# Lumina AI Chat 🚀

Lumina AI Chat is a premium, full-stack conversational AI platform designed with a futuristic **Glassmorphism UI** and powered by the blazing-fast **Llama 3.1** model via **Groq**. This application demonstrates a seamless integration of real-time streaming, persistent conversation history, and robust API security.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat&logo=fastapi)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat&logo=react)
![LangChain](https://img.shields.io/badge/Framework-LangChain-121212?style=flat&logo=chainlink)

---

## ✨ Key Features

- **⚡ Blazing Fast Streaming**: Real-time response generation using Groq's high-performance inference engine.
- **💎 Glassmorphism UI**: A stunning, modern interface with frosted glass effects, smooth gradients, and interactive animations.
- **💾 Persistent History**: Full multi-session support with SQLite database integration to save and manage your chat history.
- **🏷️ Smart Titling**: AI-powered automatic title generation for every new conversation.
- **🔐 Secure Architecture**: Backend endpoints protected by custom API Key validation.
- **📱 Fully Responsive**: Optimized for a premium experience across desktops, tablets, and mobile devices.

---

## 🛠️ Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework.
- **LangChain**: Orchestration for LLM workflows.
- **Groq SDK**: Integration with Llama-3.1-8b-instant.
- **SQLite**: Lightweight, reliable persistent storage.
- **SSE (Server-Sent Events)**: For real-time token streaming.

### Frontend
- **React + Vite**: For a fast and reactive user interface.
- **Lucide React**: For beautiful, consistent iconography.
- **CSS3 (Custom)**: Bespoke glassmorphism and animation system.

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- A [Groq API Key](https://console.groq.com/)

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # Windows
   # source venv/bin/activate    # Mac/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend/` folder:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   CHATBOT_API_KEY=your_custom_secure_key
   ```
5. Start the server:
   ```bash
   uvicorn main:app --reload
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` folder:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   VITE_CHATBOT_API_KEY=your_custom_secure_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
ai_chatbot/
├── backend/
│   ├── main.py            # FastAPI entry point & API logic
│   ├── chatbot.db         # SQLite database (auto-generated)
│   └── .env               # Backend secrets
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── utils/         # Helper functions
│   │   └── App.jsx        # Main application logic
│   └── .env               # Frontend configuration
└── README.md
```

---

## 🛡️ Security
The API is protected using a custom `X-API-Key` header. Ensure that the `CHATBOT_API_KEY` matches in both the backend and frontend `.env` files to allow successful communication.

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

Developed with ❤️ by **Mohammed Afzal**
