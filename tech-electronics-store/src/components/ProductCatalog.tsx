import React, { useState } from "react";
import { 
  Star, 
  ShoppingCart, 
  Sparkles, 
  Eye, 
  Layers, 
  Info,
  CheckCircle,
  HelpCircle,
  Volume2,
  Headphones,
  Bluetooth,
  Watch,
  BatteryCharging,
  Cpu
} from "lucide-react";
import { Product, Category } from "../types";

// Dynamic dictionary helper to render correct lucide vectors for electronic gadgets
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Headphones,
  Bluetooth,
  Watch,
  BatteryCharging,
  Cpu,
  Volume2
};

interface ProductCatalogProps {
  isDarkMode: boolean;
  products: Product[];
  onAddToCart: (product: Product, quantity: number, color: string) => void;
  searchFilter: string;
  selectedCategory: string;
}

export default function ProductCatalog({
  isDarkMode,
  products,
  onAddToCart,
  searchFilter,
  selectedCategory
}: ProductCatalogProps) {
  
  // Selected variant state for each product card
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  
  // Dynamic details modal
  const [activeDetailProduct, setActiveDetailProduct] = useState<Product | null>(null);

  // Apply filters
  const filteredProducts = products.filter((p) => {
    // Category match
    if (selectedCategory !== "ALL" && p.category !== selectedCategory) {
      return false;
    }
    // Search filter name, specs, description
    if (searchFilter) {
      const term = searchFilter.toLowerCase();
      const matchName = p.name.toLowerCase().includes(term);
      const matchCat = p.category.toLowerCase().includes(term);
      const matchDesc = p.description.toLowerCase().includes(term);
      if (!matchName && !matchCat && !matchDesc) return false;
    }
    return true;
  });

  // Handle color change
  const selectColorForProduct = (productId: string, hexColor: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: hexColor }));
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Inventory Status banner */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-slate-50 border-slate-200"
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 animate-pulse">
            <Sparkles size={16} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-inherit">Storewide Promo Running: NEBULA20</span>
            <span className={`text-[11px] ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              Enter discount voucher code <code className="px-1.5 py-0.5 rounded bg-slate-800 text-purple-300 font-mono text-[10px]">NEBULA20</code> at the cart summary to claim 20% flat reduction.
            </span>
          </div>
        </div>
        <span className="text-[10px] uppercase font-mono font-black text-[#A78BFA] bg-[#7C3AED]/15 px-3 py-1 rounded">
          Guaranteed Worldwide Express Shipping
        </span>
      </div>

      {/* Grid listing */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center flex flex-col items-center justify-[#0B0F19]">
          <Info size={40} className="text-[#94A3B8] stroke-1 mb-4 animate-pulse" />
          <h4 className="font-bold text-base">No matching products found</h4>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-sm">
            We couldn't locate any electronic gears of that type. Redefine your current category filter or type something else.
          </p>
        </div>
      ) : (
        <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => {
            // Get Lucide icon vector safely
            const VectorIcon = ICON_MAP[prod.iconName] || Headphones;
            
            // Get selected color or fallback to first option
            const currColorHex = selectedColors[prod.id] || prod.colors[0].hex;
            const currentSelectedColorObj = prod.colors.find(c => c.hex === currColorHex) || prod.colors[0];

            return (
              <div 
                key={prod.id}
                className={`border rounded-xl p-5 flex flex-col transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl ${
                  isDarkMode 
                    ? "bg-[#111827] border-[#1E293B] text-white hover:border-[#7C3AED]/40" 
                    : "bg-white border-[#E2E8F0] text-[#111827] hover:border-[#7C3AED]/40"
                }`}
              >
                {/* Header Tag / Rating */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    prod.isPopular
                      ? "bg-rose-500/10 text-rose-400"
                      : isDarkMode ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
                  }`}>
                    {prod.isPopular ? "🔥 Hot Seller" : prod.category}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                    <Star size={13} className="fill-current" />
                    <span>{prod.rating}</span>
                    <span className={`text-[10px] font-medium ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}>
                      ({prod.reviewsCount})
                    </span>
                  </div>
                </div>

                {/* Device Micro Graphical Mock Representation */}
                <div className="relative w-full h-40 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-950/15 via-slate-900/5 to-slate-900/10 dark:from-purple-950/10 dark:to-slate-950/5 mb-4 border border-dashed border-slate-700/20 group-hover:border-purple-500/20">
                  <div className="relative p-6 rounded-2xl bg-[#0B0F19]/25 dark:bg-[#0B0F19]/40 border border-slate-800/10 transition-transform group-hover:scale-115">
                    <VectorIcon size={52} className="text-[#A78BFA] opacity-90 drop-shadow-[0_0_15px_rgba(124,58,237,0.4)]" />
                  </div>
                  
                  {/* Dynamic circle representing chosen active color */}
                  <span 
                    className="absolute bottom-2.5 right-2.5 w-4 h-4 rounded-full border border-white/50 shadow transition-all duration-300"
                    style={{ backgroundColor: currColorHex }}
                  />
                </div>

                {/* Info block */}
                <div className="flex-1 flex flex-col mb-4">
                  <h4 className={`font-black tracking-tight text-sm mb-1 text-inherit ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  }`}>
                    {prod.name}
                  </h4>
                  <p className={`text-[11px] leading-relaxed line-clamp-2 ${
                    isDarkMode ? "text-slate-400" : "text-slate-500"
                  }`}>
                    {prod.description}
                  </p>
                </div>

                {/* Product Variant Color Circles Selector */}
                <div className="mb-4">
                  <span className={`block text-[9px] uppercase tracking-wider font-extrabold mb-1.5 ${
                    isDarkMode ? "text-slate-500" : "text-slate-400"
                  }`}>
                    Finish: <span className="text-purple-400 capitalize">{currentSelectedColorObj.name}</span>
                  </span>
                  <div className="flex gap-2">
                    {prod.colors.map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => selectColorForProduct(prod.id, col.hex)}
                        className={`w-5 h-5 rounded-full outline-offset-2 transition-all cursor-pointer ${
                          currColorHex === col.hex 
                            ? "ring-2 ring-[#7C3AED] scale-110" 
                            : "opacity-80 hover:scale-105"
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Stock allocation level */}
                <div className="mb-4 space-y-1">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className={isDarkMode ? "text-slate-500" : "text-slate-400"}>Availability Status</span>
                    <span className={prod.stock < 15 ? "text-amber-500 animate-pulse font-mono font-black" : "text-emerald-400"}>
                      {prod.stock < 15 ? `Strictly Limited: ${prod.stock} left` : "Ready to ship"}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        prod.stock < 15 ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                      style={{ width: `${Math.min((prod.stock / 150) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Pricing / Operations footer */}
                <div className="pt-3 border-t border-dashed border-slate-705/10 flex items-center justify-between gap-2 mt-auto">
                  <div className="flex flex-col">
                    <span className={`text-[9px] uppercase tracking-wider font-bold ${
                      isDarkMode ? "text-slate-500" : "text-slate-400"
                    }`}>Price (MSRP)</span>
                    <span className="text-lg font-black tracking-tight">
                      ${prod.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* View Details */}
                    <button
                      onClick={() => setActiveDetailProduct(prod)}
                      className={`p-2 rounded-lg border transition-all cursor-pointer ${
                        isDarkMode
                          ? "bg-slate-900 border-slate-805 text-slate-350 hover:text-white hover:bg-slate-800"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:text-black hover:bg-slate-100"
                      }`}
                      title="Inspect full device specifications"
                    >
                      <Eye size={13} />
                    </button>

                    {/* Add to Cart */}
                    <button
                      onClick={() => onAddToCart(prod, 1, currentSelectedColorObj.name)}
                      className="bg-[#7C3AED] hover:bg-[#5B21B6] active:scale-95 text-white p-2 px-3 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 shadow shadow-purple-950/20 cursor-pointer"
                    >
                      <ShoppingCart size={13} />
                      <span className="hidden xs:inline">Add to Cart</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* MODAL: Full device specs sheet */}
      {activeDetailProduct && (
        <div className="fixed inset-0 bg-[#0F172A]/70 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
          <div className={`w-full max-w-md rounded-xl overflow-hidden border shadow-2xl transition-all ${
            isDarkMode 
              ? "bg-[#1E293B] border-[#334155] text-white" 
              : "bg-white border-[#E2E8F0] text-[#111827]"
          }`}>
            
            {/* Header */}
            <div className="p-5 border-b border-dashed border-slate-700/30 flex items-center justify-between">
              <span className="font-extrabold text-sm flex items-center gap-2">
                <Layers size={14} className="text-[#7C3AED]" />
                Device Spec Sheet
              </span>
              <button 
                onClick={() => setActiveDetailProduct(null)}
                className="text-[#94A3B8] hover:text-white p-1 rounded cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Spec Body */}
            <div className="p-6 space-y-4">
              <div className="text-center pb-4 border-b border-slate-700/20">
                <h4 className="text-base font-black tracking-tight">{activeDetailProduct.name}</h4>
                <p className="text-xs text-[#7C3AED] font-mono mt-0.5">ID: {activeDetailProduct.id}</p>
              </div>

              <div className="space-y-3">
                <span className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400">Technical Highlights</span>
                <ul className="space-y-2">
                  {activeDetailProduct.specs.map((spec, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs leading-normal">
                      <CheckCircle size={12} className="text-[#10B981] mt-0.5 shrink-0" />
                      <span className={isDarkMode ? "text-slate-300" : "text-slate-600"}>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className={`text-xs p-3.5 rounded-lg leading-relaxed ${
                isDarkMode ? "bg-slate-900/60 text-slate-400" : "bg-slate-50 text-slate-500"
              }`}>
                {activeDetailProduct.description}
              </p>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-900/20 border-t border-slate-700/30 flex items-center justify-end">
              <button
                onClick={() => {
                  onAddToCart(activeDetailProduct, 1, activeDetailProduct.colors[0].name);
                  setActiveDetailProduct(null);
                }}
                className="bg-[#7C3AED] hover:bg-[#5B21B6] text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingCart size={13} />
                <span>Add Primary Color to Cart</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
