import { motion, AnimatePresence } from "framer-motion";
import { Plus, Settings, LogOut, MessageSquare, Trash2 } from "lucide-react";
import { cn } from "../utils/cn";

export function Sidebar({ isOpen, conversations, activeId, onSelect, onNewChat, onDelete }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 288, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="bg-[#161b2a]/40 border-r border-white/5 backdrop-blur-xl flex flex-col z-50 h-full overflow-hidden flex-shrink-0"
        >
          <div className="w-72 flex flex-col h-full">
            {/* New Chat Button */}
            <div className="p-6">
              <button 
                onClick={onNewChat}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 p-3 rounded-xl font-bold hover:brightness-110 transition shadow-lg shadow-indigo-500/20 active:scale-95"
              >
                <Plus size={20} />
                <span>New Chat</span>
              </button>
            </div>

            {/* History List */}
            <div className="flex-1 overflow-y-auto px-4 space-y-2 custom-scrollbar">
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2 mb-2">History</div>
              {conversations.length > 0 ? (
                conversations.map((conv) => (
                  <div key={conv.id} className="relative group">
                    <button 
                      onClick={() => onSelect(conv.id)}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                        activeId === conv.id ? "bg-white/10 text-white" : "hover:bg-white/5 text-gray-400 hover:text-gray-200"
                      )}
                    >
                      <MessageSquare size={18} className={cn(activeId === conv.id ? "text-indigo-400" : "text-gray-500")} />
                      <div className="flex-1 overflow-hidden">
                        <div className="text-sm font-medium truncate">{conv.title}</div>
                        <div className="text-[10px] opacity-50">
                          {conv.messages.length} messages
                        </div>
                      </div>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(conv.id);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center opacity-50">
                  <MessageSquare size={24} className="mb-2" />
                  <p className="text-[10px] font-medium uppercase tracking-wider">No history</p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-white/5 space-y-1">
              <SidebarItem icon={<Settings size={18}/>} label="Settings" />
              <SidebarItem icon={<LogOut size={18}/>} label="Logout" />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function SidebarItem({ icon, label }) {
  return (
    <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition group">
      <div className="group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
