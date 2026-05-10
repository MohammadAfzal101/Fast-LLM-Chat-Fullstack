import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Zap } from "lucide-react";

// Components
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { MessageBubble } from "./components/MessageBubble";
import { InputSection } from "./components/InputSection";
import { LoadingSkeleton } from "./components/LoadingSkeleton";

// Hooks & Constants
import { useChat } from "./hooks/useChat";
import { APP_NAME } from "./config/constants";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [message, setMessage] = useState("");
  const scrollRef = useRef(null);

  const {
    conversations,
    activeConversation,
    activeConversationId,
    setActiveConversationId,
    loading,
    sendMessage,
    createConversation,
    deleteConversation,
  } = useChat();

  // Auto-scroll logic
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "auto" });
    }
  }, [activeConversation?.messages, loading]);

  const handleSend = () => {
    if (!message.trim()) return;
    sendMessage(message);
    setMessage("");
  };

  return (
    <div className="flex h-screen bg-[#0f111a] text-white overflow-hidden font-sans selection:bg-indigo-500/30">
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        conversations={conversations}
        activeId={activeConversationId}
        onSelect={setActiveConversationId}
        onNewChat={createConversation}
        onDelete={deleteConversation}
      />

      <main className="flex-1 flex flex-col relative min-w-0">
        
        <Navbar 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          isSidebarOpen={isSidebarOpen} 
          appName={APP_NAME}
        />

        <div className="flex-1 overflow-y-auto px-4 md:px-0 py-8 custom-scrollbar">
          <div className="max-w-4xl mx-auto space-y-10 pb-32">
            
            {/* Landing UI */}
            {(!activeConversation?.messages || activeConversation.messages.length === 0) && (
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center py-20">
                <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-2xl backdrop-blur-2xl">
                  <Cpu size={40} className="text-indigo-500 animate-pulse" />
                </div>
                <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-gray-500 text-transparent bg-clip-text">What's on your mind?</h2>
                <p className="text-gray-500 max-w-sm mx-auto text-sm">Start a new conversation with your futuristic AI assistant.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-10 max-w-lg mx-auto">
                   <PromptSuggestion icon={<Zap className="text-yellow-500"/>} text="Write a React component" />
                   <PromptSuggestion icon={<Cpu className="text-indigo-500"/>} text="Explain Neural Networks" />
                </div>
              </motion.div>
            )}

            <AnimatePresence initial={false}>
              {activeConversation?.messages?.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
            </AnimatePresence>

            {loading && <LoadingSkeleton />}

            <div ref={scrollRef} />
          </div>
        </div>

        <InputSection 
          message={message} 
          setMessage={setMessage} 
          onSend={handleSend} 
          loading={loading} 
        />
      </main>
    </div>
  );
}

function PromptSuggestion({ icon, text }) {
  return (
    <button className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition text-left group">
      <div className="p-2 bg-[#0f111a] rounded-lg group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-xs font-semibold text-gray-300">{text}</span>
    </button>
  );
}

export default App;