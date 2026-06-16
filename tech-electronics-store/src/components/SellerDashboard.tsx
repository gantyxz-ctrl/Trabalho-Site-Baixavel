import React, { useState } from "react";
import { 
  Plus, 
  Tag, 
  Percent, 
  Cpu, 
  TrendingUp, 
  LayoutDashboard, 
  Sparkles, 
  Users, 
  CheckCircle,
  Clock,
  ShieldCheck,
  ChevronRight,
  RefreshCw
} from "lucide-react";
import { Order, OrderStatus } from "../types";
import { PRODUCTS } from "../utils";

interface SellerDashboardProps {
  isDarkMode: boolean;
  orders: Order[];
  activeVisitors: number;
  setActiveVisitors: (v: number) => void;
  onAddCoupon: (code: string, multiplier: number) => void;
  onClearSalesData: () => void;
  couponCodes: Record<string, number>;
}

export default function SellerDashboard({
  isDarkMode,
  orders,
  activeVisitors,
  setActiveVisitors,
  onAddCoupon,
  onClearSalesData,
  couponCodes
}: SellerDashboardProps) {
  
  // Custom coupon creator fields
  const [newCode, setNewCode] = useState("");
  const [newDiscount, setNewDiscount] = useState<number>(25);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedCode = newCode.trim().toUpperCase();
    if (!formattedCode || newDiscount <= 0 || newDiscount > 90) return;

    onAddCoupon(formattedCode, newDiscount);
    setNewCode("");
  };

  // Calculations
  const lifetimeSalesCount = orders.length;
  
  // Dynamic categories sales breakdown state calculations
  const categorySales: Record<string, number> = {
    "Audio & Sound": 0,
    "Wearables & IoT": 0,
    "Power & Charging": 0,
    "Workspace Gears": 0
  };

  orders.forEach(o => {
    o.items.forEach(it => {
      const cat = it.product.category;
      if (categorySales[cat] !== undefined) {
        categorySales[cat] += (it.product.price * it.quantity);
      } else {
        categorySales[cat] = (it.product.price * it.quantity);
      }
    });
  });

  const totalMerchantRevenue = orders.reduce((acc, curr) => acc + curr.total, 0);

  // SLA math simulation
  const successfulFullfills = orders.filter(o => o.status !== OrderStatus.Pending).length;
  const deliverySucceededPercent = orders.length > 0 ? (successfulFullfills / orders.length) * 100 : 100.00;

  return (
    <div id="seller-telemetry-console" className="space-y-6">
      
      {/* Overview stats header */}
      <div className={`p-4 rounded-xl border flex items-center justify-between ${
        isDarkMode ? "bg-slate-900/60 border-slate-805" : "bg-slate-50 border-slate-200"
      }`}>
        <div className="flex items-center gap-2">
          <LayoutDashboard size={16} className="text-[#7C3AED]" />
          <span className="text-xs font-bold uppercase tracking-wider">Merchant Performance Metrics</span>
        </div>
        <button
          onClick={onClearSalesData}
          className="text-[10px] uppercase font-black tracking-wider text-rose-400 hover:text-rose-500 cursor-pointer"
          title="Reset storefront metrics for telemetry sandbox simulation"
        >
          Reset Storefront Data Sandbox
        </button>
      </div>

      {/* Grid: 2 columns split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1: Categories Breakdown Metrics (Left-span 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Category split cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(categorySales).map(([categoryName, salesAmount]) => (
              <div 
                key={categoryName}
                className={`p-5 rounded-xl border relative overflow-hidden flex flex-col justify-between h-28 ${
                  isDarkMode 
                    ? "bg-[#111827] border-[#1E293B] text-white" 
                    : "bg-white border-[#E2E8F0] text-black"
                }`}
              >
                <div className="space-y-1">
                  <span className={`block text-[10px] uppercase tracking-wider font-extrabold ${
                    isDarkMode ? "text-slate-500" : "text-slate-400"
                  }`}>
                    {categoryName} Volume
                  </span>
                  <h3 className="text-2xl font-black tracking-tight font-mono">
                    ${salesAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </h3>
                </div>

                {/* Progress ratio */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className={isDarkMode ? "text-[#475569]" : "text-slate-400"}>SaaS Category Share</span>
                    <span className="text-indigo-400">
                      {totalMerchantRevenue > 0 ? ((salesAmount / totalMerchantRevenue) * 100).toFixed(1) : "0.0"}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${totalMerchantRevenue > 0 ? (salesAmount / totalMerchantRevenue) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SLA Performance metrics detail */}
          <div className={`p-6 rounded-xl border ${
            isDarkMode ? "bg-[#111827] border-slate-900" : "bg-white border-slate-100"
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] flex items-center gap-1.5 border-b border-slate-850/40 pb-3 mb-4">
              <ShieldCheck size={14} className="text-[#10B981]" />
              <span>Fullfilment & Delivery Logistics Uptime</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <span className="text-3xl font-black tracking-tight font-mono">{deliverySucceededPercent.toFixed(1)}%</span>
                <p className={`text-[11px] leading-relaxed ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  Represents transaction fulfillment pipeline conversion accuracy where parcel status has cleared payment triggers.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-slate-300">Stripe Inbound SSL Handshake Success</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Clock size={14} className="text-violet-400 shrink-0" />
                  <span className="font-semibold text-slate-300">Carrier Dispatch Event Hooks Active</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <RefreshCw size={14} className="text-[#7C3AED] shrink-0 animate-spin" />
                  <span className="font-semibold text-slate-300">Polling active catalogs interval</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Column 2: Coupon Creator & Live codes Registry (Right-span 1) */}
        <div className="space-y-6">
          
          {/* Discount Creator panel */}
          <div className={`p-5 rounded-xl border flex flex-col ${
            isDarkMode ? "bg-[#111827] border-[#1E293B]" : "bg-white border-[#E2E8F0]"
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-4 flex items-center gap-1.5 border-b border-slate-850/30 pb-2.5">
              <Tag size={13} className="text-[#2563EB]" />
              <span>Create Coupon Codes</span>
            </h4>

            <form onSubmit={handleCreateCoupon} className="space-y-3">
              
              <div>
                <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-500 mb-1">
                  Voucher Title Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ULTRA35"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className={`w-full text-xs font-mono font-bold uppercase px-3 py-2 rounded border outline-none ${
                    isDarkMode
                      ? "bg-[#0B0F19] border-slate-800 text-white focus:border-[#7C3AED]"
                      : "bg-slate-50 border-slate-205 text-black focus:border-[#7C3AED]"
                  }`}
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider font-extrabold text-[#475569] mb-1 justify-between flex">
                  <span>Percent Discount</span>
                  <span className="text-violet-400 font-mono">{newDiscount}% Off</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="90"
                  step="5"
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#7C3AED]"
                />
              </div>

              <button
                type="submit"
                disabled={!newCode.trim()}
                className={`w-full py-2 rounded-lg text-xs font-black uppercase text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  !newCode.trim()
                    ? "bg-slate-850 text-slate-500"
                    : "bg-[#7C3AED] hover:bg-[#5B21B6] shadow shadow-purple-950"
                }`}
              >
                <Plus size={13} />
                <span>Publish Promo Code</span>
              </button>

            </form>
          </div>

          {/* Active Promo Codes list */}
          <div className={`p-5 rounded-xl border ${
            isDarkMode ? "bg-[#111827] border-[#1E293B]" : "bg-white border-[#E2E8F0]"
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-4 border-b border-slate-850/30 pb-2.5">
              Current Vouchers Registry
            </h4>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {Object.entries(couponCodes).map(([code, value]) => (
                <div 
                  key={code}
                  className="p-2.5 rounded border border-slate-800 bg-[#0B0F19]/40 flex items-center justify-between text-xs font-mono"
                >
                  <span className="font-black text-purple-300 uppercase select-all">{code}</span>
                  <span className="text-emerald-400 font-bold font-mono">{value}% OFF</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
