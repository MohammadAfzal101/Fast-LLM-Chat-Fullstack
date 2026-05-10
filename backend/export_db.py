import sqlite3
import csv
import os

def export_to_csv():
    db_file = 'chatbot.db'
    output_file = 'chat_export.csv'
    
    if not os.path.exists(db_file):
        print(f"Error: {db_file} not found!")
        return

    try:
        conn = sqlite3.connect(db_file)
        conn.row_factory = sqlite3.Row
        c = conn.cursor()
        
        # Join conversations and messages for a complete report
        query = '''
            SELECT 
                c.id as conversation_id, 
                c.title, 
                m.role, 
                m.content, 
                m.timestamp 
            FROM conversations c 
            JOIN messages m ON c.id = m.conversation_id 
            ORDER BY m.timestamp ASC
        '''
        
        rows = c.execute(query).fetchall()
        
        with open(output_file, 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            # Write Header
            writer.writerow(['Conversation ID', 'Title', 'Role', 'Content', 'Timestamp'])
            
            # Write Data
            for row in rows:
                writer.writerow([
                    row['conversation_id'], 
                    row['title'], 
                    row['role'], 
                    row['content'], 
                    row['timestamp']
                ])
                
        print(f"Success! Your data has been exported to: {output_file}")
        conn.close()
        
    except Exception as e:
        print(f"Error during export: {e}")

if __name__ == "__main__":
    export_to_csv()
