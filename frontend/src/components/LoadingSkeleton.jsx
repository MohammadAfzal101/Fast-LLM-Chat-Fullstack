import { motion } from "framer-motion";
import { Bot } from "lucide-react";

export function LoadingSkeleton() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-4">
      <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center animate-pulse shadow-lg shadow-indigo-500/20">
        <Bot size={22} />
      </div>
      <div className="bg-[#1c2235]/60 p-5 rounded-2xl border border-white/5 w-full max-w-sm space-y-3">
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent animate-shimmer" />
        </div>
        <div className="h-2 w-2/3 bg-white/5 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent animate-shimmer" />
        </div>
      </div>
    </motion.div>
  );
}
