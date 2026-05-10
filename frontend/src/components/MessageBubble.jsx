import { motion } from "framer-motion";
import { Bot, CheckCheck } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "../utils/cn";

export function MessageBubble({ msg }) {
  const isAI = msg.role === "ai";

  return (
    <motion.div 
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={cn(
        "flex items-start gap-4 group",
        !isAI ? "flex-row-reverse" : ""
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10 shadow-lg",
        isAI ? "bg-indigo-600 shadow-indigo-500/20" : "bg-slate-800"
      )}>
        {isAI ? <Bot size={22} /> : <div className="text-[10px] font-bold">YOU</div>}
      </div>

      <div className={cn(
        "flex flex-col gap-2 max-w-[85%] md:max-w-[75%]",
        !isAI ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "p-5 rounded-2xl shadow-xl prose prose-invert prose-p:leading-relaxed prose-pre:bg-[#0b0d14] prose-pre:border prose-pre:border-white/5",
          !isAI 
          ? "bg-gradient-to-br from-indigo-600/90 to-blue-600/90 rounded-tr-none" 
          : "bg-[#1c2235]/60 border border-white/5 backdrop-blur-xl rounded-tl-none"
        )}>
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
        <div className="flex items-center gap-2 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-bold text-gray-600 uppercase">{msg.time}</span>
          {!isAI && <CheckCheck size={14} className="text-indigo-500/70" />}
        </div>
      </div>
    </motion.div>
  );
}
