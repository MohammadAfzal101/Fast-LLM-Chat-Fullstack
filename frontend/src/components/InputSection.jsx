import { Sparkles, Send } from "lucide-react";
import { cn } from "../utils/cn";

export function InputSection({ message, setMessage, onSend, loading }) {
  return (
    <div className="p-4 md:p-8 w-full max-w-4xl mx-auto absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0f111a] via-[#0f111a]/95 to-transparent pt-20">
      <div className="bg-[#1c2235]/80 border border-white/10 rounded-[2rem] p-2 flex items-center gap-3 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        
        <button className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-indigo-400 transition hover:bg-white/5 rounded-2xl group">
          <Sparkles size={22} className="group-hover:scale-110 transition-transform" />
        </button>

        <input
          type="text"
          placeholder="Message AI Chatbot..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
          className="flex-1 bg-transparent text-white outline-none placeholder:text-gray-600 text-base py-3"
        />

        <button
          onClick={onSend}
          disabled={loading}
          className="bg-gradient-to-br from-indigo-500 to-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center font-bold hover:brightness-110 active:scale-95 transition shadow-lg shadow-indigo-500/20 disabled:opacity-30 group"
        >
          <Send size={20} className={cn("transition-transform", !loading && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5")} />
        </button>
      </div>
      <p className="text-[10px] text-gray-600 text-center mt-4 tracking-tight">AI can make mistakes. Check important info.</p>
    </div>
  );
}
