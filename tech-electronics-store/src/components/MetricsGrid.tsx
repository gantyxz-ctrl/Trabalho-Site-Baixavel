import React from "react";
import { TrendingUp, Users, ShieldCheck, DollarSign } from "lucide-react";

interface MetricsGridProps {
  isDarkMode: boolean;
  activeVisitors: number;
  setActiveVisitors: (visitors: number) => void;
  grossSales: number; // in USD
  checkoutSLA: number; // in %
}

export default function MetricsGrid({
  isDarkMode,
  activeVisitors,
  setActiveVisitors,
  grossSales,
  checkoutSLA
}: MetricsGridProps) {
  // Generate points for sparkline
  const points = [
    12, 17, 15, 24, 20, 31, 28, 42, 38, 51, 47, 59, 53, 67, 60, 72, 85, 76, 92,
    88, 104, 98, 115, 108, 124, 118, 131
  ];
  
  const conversionRate = Math.min(Math.round((activeVisitors / 120) * 1.8), 22).toFixed(1);

  return (
    <div id="store-metrics" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      
      {/* Gross Revenue Card */}
      <div 
        className={`border rounded-xl p-5 relative overflow-hidden transition-all duration-300 ${
          isDarkMode 
            ? "bg-[#111827] border-[#1E293B] text-white" 
            : "bg-white border-[#E2E8F0] text-[#111827]"
        }`}
      >
        <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none text-[#7C3AED]">
          <DollarSign className="w-16 h-16" />
        </div>
        
        <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
          Gross Sales Revenue
        </p>
        
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-xl font-black text-rose-400">$</span>
          <h3 className="text-3xl font-extrabold tracking-tight">
            {grossSales.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <span className="text-[11px] font-bold text-emerald-400 ml-1">USD</span>
        </div>

        {/* Custom sparkline showing sales velocity */}
        <div className="mt-4 h-8 w-full relative">
          <svg className="w-full h-full" viewBox="0 0 300 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="revenueSparkGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d={`M0 40 L0 32 L15 ${points[0]} L30 ${points[1]} L45 ${points[2]} L60 ${points[3]} L75 ${points[4]} L90 ${points[5]} L105 ${points[6]} L120 ${points[7]} L135 ${points[8]} L150 ${points[9]} L165 ${points[10]} L180 ${points[11]} L195 ${points[12]} L210 ${points[13]} L225 ${points[14]} L240 ${points[15]} L255 ${points[16]} L270 ${points[17]} L285 ${points[18]} L300 ${38 - (grossSales % 20)} L300 40 Z`}
              fill="url(#revenueSparkGradient)"
            />
            <path
              d={`M0 32 L15 ${points[0]} L30 ${points[1]} L45 ${points[2]} L60 ${points[3]} L75 ${points[4]} L90 ${points[5]} L105 ${points[6]} L120 ${points[7]} L135 ${points[8]} L150 ${points[9]} L165 ${points[10]} L180 ${points[11]} L195 ${points[12]} L210 ${points[13]} L225 ${points[14]} L240 ${points[15]} L255 ${points[16]} L270 ${points[17]} L285 ${points[18]} L300 ${32 - (grossSales % 15)}`}
              fill="none"
              stroke="#7C3AED"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#7C3AED] px-1.5 py-0.5 bg-[#7C3AED]/10 rounded">
              +14.8%
            </span>
            <span className={isDarkMode ? "text-[#475569]" : "text-slate-400"}>vs previous cycle</span>
          </div>
          <span className="text-[#94A3B8] font-mono select-none text-[9px]">Live Order Pipeline</span>
        </div>
      </div>

      {/* Store Visitors slider */}
      <div 
        className={`border rounded-xl p-5 relative overflow-hidden transition-all duration-300 ${
          isDarkMode 
            ? "bg-[#111827] border-[#1E293B] text-white" 
            : "bg-white border-[#E2E8F0] text-[#111827]"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
            Storefront Buyers
          </p>
          <Users size={14} className="text-[#2563EB] opacity-75" />
        </div>

        <div className="flex items-baseline gap-2 mt-1">
          <h3 className="text-3xl font-extrabold tracking-tight">{activeVisitors}</h3>
          <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-[#7C3AED]/10 text-[#7C3AED]">
            {conversionRate}% checkout ready
          </span>
        </div>

        {/* Custom interactive Slider for changing active buyer simulations! */}
        <div className="mt-4">
          <div className="flex justify-between items-center text-[10px] text-[#94A3B8] mb-1">
            <span>Adjust simulated traffic:</span>
            <span className="font-mono">{activeVisitors}/600 cap</span>
          </div>
          <input
            type="range"
            min="10"
            max="600"
            value={activeVisitors}
            onChange={(e) => setActiveVisitors(Number(e.target.value))}
            className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-300 dark:bg-slate-800 accent-[#7C3AED]"
          />
        </div>

        <p className={`text-[10px] mt-2.5 leading-normal ${isDarkMode ? "text-[#475569]" : "text-slate-400"}`}>
          Adjust simulated storefront traffic to trigger faster transactions of devices!
        </p>
      </div>

      {/* Stripe Payment Gateway SLA */}
      <div 
        className={`border rounded-xl p-5 relative overflow-hidden transition-all duration-300 ${
          isDarkMode 
            ? "bg-[#111827] border-[#1E293B] text-white" 
            : "bg-white border-[#E2E8F0] text-[#111827]"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
            Checkout SLA Gateway
          </p>
          <ShieldCheck size={14} className="text-[#10B981] opacity-75" />
        </div>

        <div className="flex items-baseline gap-2 mt-1">
          <h3 className="text-3xl font-extrabold tracking-tight">{checkoutSLA.toFixed(2)}%</h3>
          <span className="text-xs text-slate-400 font-semibold">Tunnels Secured</span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full relative flex items-center justify-center ${
            checkoutSLA > 98 
              ? "bg-[#10B981]" 
              : "bg-rose-500"
          }`}>
            <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping bg-emerald-400`}></span>
          </div>
          <span className={`text-[10px] font-black tracking-wider uppercase ${
            checkoutSLA > 98 
              ? "text-[#10B981]" 
              : "text-rose-500"
          }`}>
            {checkoutSLA > 98 
              ? "Merchant Gateway Operational" 
              : "High payment refusal rate observed"
            }
          </span>
        </div>

        {/* Dynamic visual grid representing past checkouts */}
        <div className="mt-4 grid grid-cols-4 gap-1">
          {[...Array(24)].map((_, i) => (
            <div 
              key={i} 
              className={`h-4 rounded-sm transition-all hover:scale-110 cursor-pointer ${
                checkoutSLA > 98 
                  ? "bg-emerald-500/80" 
                  : i % 7 === 0 
                    ? "bg-rose-500"
                    : "bg-emerald-500/80"
              }`}
              title={`Hour ${24 - i}h ago: 100%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
