import React from "react";
import { 
  X, 
  Terminal, 
  LayoutDashboard, 
  Key, 
  Sun, 
  Moon, 
  Sparkles, 
  Search,
  ShoppingBag,
  ShoppingCart,
  Receipt,
  Volume2
} from "lucide-react";

interface SidebarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  ordersCount: number;
  searchFilter: string;
  setSearchFilter: (term: string) => void;
}

export default function Sidebar({
  isDarkMode,
  onToggleTheme,
  activeTab,
  setActiveTab,
  cartCount,
  ordersCount,
  searchFilter,
  setSearchFilter
}: SidebarProps) {
  
  const customerItems = [
    { id: "catalog", label: "Catalog & Products", icon: ShoppingBag },
    { id: "cart", label: "Shopping Cart", icon: ShoppingCart },
    { id: "orders", label: "Order History", icon: Receipt },
  ];

  const merchantItems = [
    { id: "dashboard", label: "Sales & Telemetry", icon: LayoutDashboard },
    { id: "api-keys", label: "Security & API Keys", icon: Key },
    { id: "logs", label: "Core Webhooks", icon: Terminal },
  ];

  return (
    <aside 
      id="store-sidebar"
      className={`w-64 border-r flex flex-col shrink-0 transition-all duration-300 ${
        isDarkMode 
          ? "bg-[#0B0F19] border-[#1E293B] text-[#F8FAFC]" 
          : "bg-[#FFFFFF] border-[#E2E8F0] text-[#111827]"
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.35)] flex items-center justify-center text-white">
            <Sparkles size={16} className="animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-violet-400 via-indigo-300 to-[#7C3AED] text-transparent bg-clip-text">
              Nebula Tech
            </span>
            <span className="text-[9px] font-mono tracking-wider uppercase text-[#94A3B8] font-bold">Concept Store</span>
          </div>
        </div>
      </div>

      {/* Quick Search */}
      <div className="px-4 mb-4">
        <div className={`relative flex items-center rounded-lg border px-3 py-1.5 transition-all ${
          isDarkMode 
            ? "bg-[#111827] border-[#1E293B] text-white focus-within:border-[#7C3AED]" 
            : "bg-[#F1F5F9] border-[#E2E8F0] text-[#111827] focus-within:border-[#7C3AED]"
        }`}>
          <Search size={14} className="text-[#94A3B8] mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Search headphones..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="bg-transparent border-none outline-none text-xs w-full placeholder-[#94A3B8] text-inherit"
          />
          {searchFilter && (
            <button 
              onClick={() => setSearchFilter("")} 
              className="text-[#94A3B8] hover:text-white ml-1 shrink-0"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 px-4 space-y-6 overflow-y-auto pt-2">
        
        {/* Customer Section */}
        <div>
          <span className={`block text-[10px] uppercase tracking-widest font-black mb-2 px-3 ${
            isDarkMode ? "text-[#475569]" : "text-slate-400"
          }`}>
            Storefront
          </span>
          <nav className="space-y-1">
            {customerItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? isDarkMode 
                        ? "bg-[#1E293B] border border-[#1E293B]/60 text-white" 
                        : "bg-[#E2E8F0] border border-[#CBD5E1] text-[#111827]"
                      : isDarkMode
                        ? "text-[#94A3B8] hover:text-white hover:bg-[#111827]"
                        : "text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full transition-all ${
                      isActive 
                        ? "bg-[#7C3AED]" 
                        : isDarkMode ? "bg-slate-800" : "bg-slate-300"
                    }`}></div>
                    <Icon size={14} className="opacity-80 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  
                  {item.id === "cart" && cartCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#7C3AED] text-white animate-bounce-slow">
                      {cartCount}
                    </span>
                  )}

                  {item.id === "orders" && ordersCount > 0 && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isDarkMode ? "bg-indigo-950/40 text-indigo-300" : "bg-indigo-100 text-[#7C3AED]"
                    }`}>
                      {ordersCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Merchant Section */}
        <div>
          <span className={`block text-[10px] uppercase tracking-widest font-black mb-2 px-3 ${
            isDarkMode ? "text-[#475569]" : "text-slate-400"
          }`}>
            Seller Console
          </span>
          <nav className="space-y-1">
            {merchantItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? isDarkMode 
                        ? "bg-[#1E293B] border border-[#1E293B]/60 text-white" 
                        : "bg-[#E2E8F0] border border-[#CBD5E1] text-[#111827]"
                      : isDarkMode
                        ? "text-[#94A3B8] hover:text-white hover:bg-[#111827]"
                        : "text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full transition-all ${
                      isActive 
                        ? "bg-[#7C3AED]" 
                        : isDarkMode ? "bg-slate-800" : "bg-slate-300"
                    }`}></div>
                    <Icon size={14} className="opacity-80 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

      </div>

      {/* Theme Toggle & Live Node Status */}
      <div className="p-4 border-t border-[#1E293B]/30 space-y-3 shrink-0">
        <div className={`flex items-center justify-between p-2.5 rounded-lg text-xs border ${
          isDarkMode 
            ? "bg-[#111827] border-[#1E293B]/70" 
            : "bg-slate-50 border-slate-200"
        }`}>
          <span className="font-semibold text-[#94A3B8]">Store Mode</span>
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-md hover:bg-opacity-90 transition-all bg-[#7C3AED] text-white shadow-lg cursor-pointer"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>

        {/* Dynamic Stripe Gateway Simulator Light */}
        <div className={`flex items-center gap-3 p-2.5 border rounded-lg ${
          isDarkMode ? "bg-slate-900/40 border-slate-850" : "bg-slate-50 border-slate-200"
        }`}>
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <div className="flex-1 flex flex-col min-w-0">
            <span className="text-[9px] font-mono uppercase text-emerald-400 font-bold">Stripe Live</span>
            <span className={`text-[9px] truncate ${isDarkMode ? "text-[#64748B]" : "text-slate-400"}`}>Webhook Webhook Connection Active</span>
          </div>
        </div>

        {/* User profile */}
        <div className="flex items-center gap-3 pt-1">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] border border-[#7C3AED]/30 flex items-center justify-center text-xs font-black text-white shadow-xl">
            JD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold truncate">Jordan Duarte</span>
            <span className="text-[10px] text-[#94A3B8] truncate">Developer Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
