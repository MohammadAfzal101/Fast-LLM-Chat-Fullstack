import { Menu, Bot, Search } from "lucide-react";

export function Navbar({ onToggleSidebar, isSidebarOpen, appName }) {
  return (
    <nav className="h-16 border-b border-white/5 flex items-center justify-between px-6 backdrop-blur-md bg-[#0f111a]/80 z-40 sticky top-0">
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors">
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Bot size={18} className="text-white" />
          </div>
          <span className="font-bold tracking-tight">{appName || "AI Chatbot"} <span className="text-indigo-400 text-xs ml-1 font-medium opacity-50">v4.0</span></span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hidden sm:block transition-colors">
          <Search size={20} />
        </button>
        <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold border border-white/10 shadow-lg">MA</div>
      </div>
    </nav>
  );
}
