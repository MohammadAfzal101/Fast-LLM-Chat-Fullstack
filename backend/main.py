from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_groq import ChatGroq
from langchain_core.messages import (
    HumanMessage,
    AIMessage,
    SystemMessage
)
from dotenv import load_dotenv
import json
import traceback
import os
import sqlite3

load_dotenv()

# Security Logic
def verify_api_key(x_api_key: str = Header(None)):
    if x_api_key != os.getenv("CHATBOT_API_KEY"):
        raise HTTPException(status_code=401, detail="Unauthorized: Invalid API Key")
    return x_api_key

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = ChatGroq(
    model="llama-3.1-8b-instant"
)

# Configuration
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FILE = os.path.join(BASE_DIR, "chatbot.db")
MAX_HISTORY = 10  # Keep last 10 messages for context

# Database Logic
def init_db():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    # Create tables
    c.execute('''CREATE TABLE IF NOT EXISTS conversations 
                 (id TEXT PRIMARY KEY, title TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS messages 
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  conversation_id TEXT, 
                  role TEXT, 
                  content TEXT, 
                  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY(conversation_id) REFERENCES conversations(id) ON DELETE CASCADE)''')
    conn.commit()
    conn.close()

# Initial DB setup
init_db()

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

SYSTEM_PROMPT = """
You are an intelligent AI assistant.
Rules:
- Be helpful and professional
- Give clear, step-by-step answers
- Use Markdown for formatting (bold, lists, code blocks)
"""

class ChatRequest(BaseModel):
    message: str
    conversation_id: str

class TitleRequest(BaseModel):
    message: str
    conversation_id: str

@app.get("/conversations", dependencies=[Depends(verify_api_key)])
async def get_conversations():
    try:
        conn = get_db_connection()
        c = conn.cursor()
        c.execute("SELECT * FROM conversations")
        convs = c.fetchall()
        
        result = []
        for conv in convs:
            # Get messages for this conversation
            c.execute("SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY timestamp ASC", (conv['id'],))
            msgs = c.fetchall()
            result.append({
                "id": conv['id'],
                "title": conv['title'],
                "messages": [{"role": m['role'], "content": m['content']} for m in msgs]
            })
        conn.close()
        return result
    except Exception as e:
        return {"error": str(e)}

@app.post("/chat", dependencies=[Depends(verify_api_key)])
async def chat(req: ChatRequest):
    try:
        conn = get_db_connection()
        c = conn.cursor()

        # 1. Ensure conversation exists
        c.execute("INSERT OR IGNORE INTO conversations (id, title) VALUES (?, ?)", (req.conversation_id, "New Chat"))
        
        # 2. Load History
        c.execute("SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY timestamp ASC LIMIT ?", 
                  (req.conversation_id, MAX_HISTORY))
        rows = c.fetchall()
        
        history = [SystemMessage(content=SYSTEM_PROMPT)]
        for row in rows:
            if row['role'] == 'human':
                history.append(HumanMessage(content=row['content']))
            elif row['role'] == 'ai':
                history.append(AIMessage(content=row['content']))

        # 3. Add current user message to DB and history
        c.execute("INSERT INTO messages (conversation_id, role, content) VALUES (?, ?, ?)", 
                  (req.conversation_id, 'human', req.message))
        conn.commit()
        history.append(HumanMessage(content=req.message))

        # 4. Generator for Streaming
        async def event_generator():
            full_response = ""
            try:
                async for chunk in llm.astream(history):
                    if chunk.content:
                        full_response += chunk.content
                        yield f"data: {json.dumps({'chunk': chunk.content})}\n\n"
                
                # Store final AI response in DB
                db_conn = get_db_connection()
                db_c = db_conn.cursor()
                db_c.execute("INSERT INTO messages (conversation_id, role, content) VALUES (?, ?, ?)", 
                            (req.conversation_id, 'ai', full_response))
                db_conn.commit()
                db_conn.close()
                
            except Exception as e:
                yield f"data: {json.dumps({'error': str(e)})}\n\n"
            
            yield "data: [DONE]\n\n"

        conn.close()
        return StreamingResponse(event_generator(), media_type="text/event-stream")

    except Exception as e:
        traceback.print_exc()
        return {"error": str(e)}

@app.post("/generate-title", dependencies=[Depends(verify_api_key)])
async def generate_title(req: TitleRequest):
    try:
        prompt = f"Generate a short, concise 3-5 word title for a chat conversation starting with this message: '{req.message}'. Return ONLY the title text, no quotes or prefix."
        response = await llm.ainvoke([HumanMessage(content=prompt)])
        title = response.content.strip().replace('"', '')
        
        conn = get_db_connection()
        c = conn.cursor()
        c.execute("UPDATE conversations SET title = ? WHERE id = ?", (title, req.conversation_id))
        conn.commit()
        conn.close()
        
        return {"title": title}
    except Exception as e:
        return {"title": "New Chat"}

@app.delete("/conversation/{conversation_id}", dependencies=[Depends(verify_api_key)])
async def delete_conversation(conversation_id: str):
    try:
        conn = get_db_connection()
        c = conn.cursor()
        c.execute("DELETE FROM conversations WHERE id = ?", (conversation_id,))
        conn.commit()
        conn.close()
        return {"status": "deleted"}
    except Exception as e:
        return {"error": str(e)}