import React from "react";
import { ShoppingBag, Sparkles, RefreshCw, ShoppingCart, Tag } from "lucide-react";
import { Category } from "../types";

interface HeaderProps {
  isDarkMode: boolean;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (category: string) => void;
  onSimulateOrder: () => void;
  isSimulating: boolean;
  cartCount: number;
  setActiveTab: (tab: string) => void;
}

export default function Header({
  isDarkMode,
  selectedCategoryFilter,
  setSelectedCategoryFilter,
  onSimulateOrder,
  isSimulating,
  cartCount,
  setActiveTab
}: HeaderProps) {
  
  const categories = [
    { value: "ALL", label: "All Tech" },
    { value: Category.Audio, label: "Audio Gears" },
    { value: Category.Wearables, label: "Smart IoT" },
    { value: Category.Power, label: "Gallium (GaN) Power" },
    { value: Category.Accessories, label: "Workspace Setups" },
  ];

  return (
    <header 
      id="store-header"
      className={`h-16 px-8 flex items-center justify-between border-b z-10 sticky top-0 transition-all ${
        isDarkMode 
          ? "bg-[#0B0F19]/90 backdrop-blur-md border-[#1E293B] text-white" 
          : "bg-[#FFFFFF]/90 backdrop-blur-md border-[#E2E8F0] text-[#111827]"
      }`}
    >
      {/* Brand Breadcrumbs */}
      <div className="flex items-center gap-3 text-xs md:text-sm">
        <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
          isDarkMode ? "bg-slate-900 text-slate-400" : "bg-slate-100 text-slate-600"
        }`}>
          Cluster-Auth-Store
        </span>
        <span className="text-[#94A3B8] font-mono">/</span>
        <div className="flex items-center gap-1.5 font-extrabold text-xs">
          <ShoppingBag size={13} className="text-[#7C3AED]" />
          <span>Catalog Inventory</span>
        </div>
      </div>

      {/* Action Buttons & Category Selection */}
      <div className="flex items-center gap-3">
        {/* Category Filter */}
        <div className={`flex items-center gap-1.5 border rounded-lg px-3 py-1 text-xs ${
          isDarkMode ? "border-[#1E293B] bg-[#111827]" : "border-[#E2E8F0] bg-slate-50"
        }`}>
          <Tag size={13} className="text-[#2563EB]" />
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="bg-transparent border-none outline-none text-xs font-semibold cursor-pointer text-inherit"
          >
            {categories.map((cat) => (
              <option 
                key={cat.value} 
                value={cat.value} 
                className={isDarkMode ? "bg-[#0F172A] text-white" : "bg-white text-black"}
              >
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Guest Order Simulator */}
        <button
          onClick={onSimulateOrder}
          className={`relative text-xs font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
            isSimulating
              ? "bg-[#7C3AED]/20 text-[#A78BFA] border-[#7C3AED]/40"
              : isDarkMode
                ? "bg-[#111827] border-[#1E293B] hover:border-[#7C3AED]/50 text-slate-350 hover:text-white"
                : "bg-slate-50 border-slate-200 hover:border-[#7C3AED]/50 text-slate-600 hover:text-black"
          }`}
          title="Simulate a real background shopper placing an order!"
        >
          <RefreshCw size={12} className={isSimulating ? "animate-spin" : ""} />
          <span>{isSimulating ? "Processing Payload..." : "Simulate Shopper Order"}</span>
        </button>

        {/* Shortcut to Cart */}
        <button
          onClick={() => setActiveTab("cart")}
          className="relative bg-[#7C3AED] hover:bg-[#5B21B6] text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-all shadow-lg hover:shadow-xl hover:shadow-indigo-900/10 flex items-center gap-1.5 cursor-pointer"
        >
          <ShoppingCart size={13} />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black leading-none text-white ring-2 ring-[#0F172A]">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
