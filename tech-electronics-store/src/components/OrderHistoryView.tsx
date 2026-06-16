import React from "react";
import { 
  CheckCircle, 
  Clock, 
  Truck, 
  MapPin, 
  Calendar, 
  Compass, 
  DollarSign, 
  Inbox,
  ShoppingBag,
  ExternalLink
} from "lucide-react";
import { Order, OrderStatus } from "../types";

interface OrderHistoryViewProps {
  isDarkMode: boolean;
  orders: Order[];
  onAdvanceOrderStatus: (orderId: string) => void; // Developer helper! Allows them to simulate shipping!
}

export default function OrderHistoryView({
  isDarkMode,
  orders,
  onAdvanceOrderStatus
}: OrderHistoryViewProps) {
  
  // Status mapper helpers
  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.Delivered:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case OrderStatus.Shipped:
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case OrderStatus.Processing:
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case OrderStatus.Pending:
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.Delivered:
        return <CheckCircle size={14} className="text-emerald-400" />;
      case OrderStatus.Shipped:
        return <Truck size={14} className="text-blue-400" />;
      case OrderStatus.Processing:
        return <Clock size={14} className="text-amber-500" />;
      case OrderStatus.Pending:
        return <Compass size={14} className="text-rose-400" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className={`p-4 rounded-xl border flex items-center justify-between ${
        isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-slate-50 border-slate-200"
      }`}>
        <div className="flex items-center gap-2">
          <ShoppingBag size={16} className="text-[#7C3AED]" />
          <span className="text-xs font-bold uppercase tracking-wider">Purchase Audit Receipts</span>
        </div>
        <span className="text-xs text-[#94A3B8] font-bold font-mono">({orders.length} items logged)</span>
      </div>

      {orders.length === 0 ? (
        <div className={`p-16 border rounded-xl border-dashed text-center flex flex-col items-center justify-center ${
          isDarkMode ? "border-slate-800" : "border-slate-350"
        }`}>
          <Inbox size={48} className="text-[#475569] mb-4 animate-bounce-slow" />
          <h5 className="font-bold text-slate-300">Receipt Ledger is Empty</h5>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-sm leading-normal">
            No mock transactions have been triggered in this sandbox session. Add headphones to your cart and trigger checkout, or click the <strong>Simulate Shopper Order</strong> action in the header to populate live transactions!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((ord) => (
            <div 
              key={ord.id}
              className={`border rounded-xl p-6 transition-all relative overflow-hidden ${
                isDarkMode ? "bg-[#111827] border-[#1E293B] text-white" : "bg-white border-[#E2E8F0] text-black"
              }`}
            >
              
              {/* Background gradient hint */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-950/20 to-transparent pointer-events-none rounded-bl-full" />
              
              {/* Header: Order ID, Status, Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dashed border-slate-800/40 pb-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-black text-[#A78BFA] tracking-wider">
                      {ord.id}
                    </span>
                    <div className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] font-black uppercase tracking-wider ${getStatusStyle(ord.status)}`}>
                      {getStatusIcon(ord.status)}
                      <span>{ord.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-400 text-[10px] font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {ord.createdAt}
                    </span>
                    <span>•</span>
                    <span className="text-violet-400 uppercase">{ord.paymentMethod} Payment Connected</span>
                  </div>
                </div>

                {/* Developer Controller: advance status */}
                {ord.status !== OrderStatus.Delivered && (
                  <button
                    onClick={() => onAdvanceOrderStatus(ord.id)}
                    className="self-start sm:self-center text-[10px] font-black uppercase tracking-wider bg-slate-900 border border-slate-805 hover:bg-slate-800 text-purple-300 px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Simulate dispatch cycles for testing store logs"
                  >
                    <span>Developer Actions: Step Parcel Status</span>
                    <ExternalLink size={11} />
                  </button>
                )}
              </div>

              {/* Grid content: Items + Delivery specs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. Items ordered */}
                <div className="md:col-span-2 space-y-3">
                  <span className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400">Purchased Inventory</span>
                  <div className="space-y-2">
                    {ord.items.map((it, idx) => (
                      <div 
                        key={idx}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          isDarkMode ? "bg-slate-950/40 border-slate-900/60" : "bg-slate-50 border-slate-100"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-black font-mono text-[#7C3AED] bg-[#7C3AED]/10 w-6 h-6 rounded-md flex items-center justify-center">
                            {it.quantity}x
                          </span>
                          <div className="space-y-0.5">
                            <span className="font-bold text-xs block truncate max-w-[200px] sm:max-w-xs">{it.product.name}</span>
                            <span className="text-[9px] text-[#94A3B8] font-bold">Finish: <span className="text-violet-400 capitalize">{it.selectedColor}</span></span>
                          </div>
                        </div>
                        <span className="text-xs font-black font-mono">
                          ${(it.product.price * it.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Customer Shipping specs */}
                <div className={`p-4 rounded-xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-950/40 border-slate-900/60" : "bg-slate-50 border-slate-100"
                }`}>
                  <div className="space-y-3">
                    <span className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 flex items-center gap-1">
                      <MapPin size={11} className="text-[#7C3AED]" />
                      <span>Shipping Telemetry</span>
                    </span>
                    <div className="space-y-1">
                      <span className="text-xs font-bold block">{ord.customerName}</span>
                      <span className="text-[10px] text-[#94A3B8] font-mono block truncate">{ord.customerEmail}</span>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                        {ord.shippingAddress}
                      </p>
                    </div>
                  </div>

                  {/* Pricing summary */}
                  <div className="pt-3 mt-4 border-t border-slate-800/40 flex justify-between items-baseline">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Total Charged:</span>
                    <span className="text-emerald-400 font-extrabold tracking-tight font-mono">
                      ${ord.total.toFixed(2)}
                    </span>
                  </div>
                </div>

              </div>

              {/* Tracker stepper meter (Visual feedback) */}
              <div className="mt-6 pt-5 border-t border-slate-850/30">
                <div className="relative flex justify-between items-center max-w-lg mx-auto">
                  
                  {/* Track line behind */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-slate-800 pointer-events-none" />
                  
                  {/* Dynamic colored progress bar */}
                  <div 
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#7C3AED] transition-all duration-500 pointer-events-none" 
                    style={{
                      width: 
                        ord.status === OrderStatus.Delivered ? "100%" :
                        ord.status === OrderStatus.Shipped ? "50%" : "0%"
                    }}
                  />

                  {/* Stepper bubbles */}
                  {/* Bubble 1: Paid */}
                  <div className="relative flex flex-col items-center gap-1.5 z-10 bg-[#111827] px-2">
                    <div className="w-5 h-5 rounded-full bg-[#7C3AED] text-white flex items-center justify-center text-[9px] font-black shadow-[0_0_10px_rgba(124,58,237,0.4)]">
                      ✓
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider">Payment Verified</span>
                  </div>

                  {/* Bubble 2: Shipped */}
                  <div className="relative flex flex-col items-center gap-1.5 z-10 bg-[#111827] px-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black transition-all ${
                      ord.status === OrderStatus.Shipped || ord.status === OrderStatus.Delivered
                        ? "bg-[#7C3AED] text-white shadow-[0_0_10px_rgba(124,58,237,0.4)]"
                        : "bg-slate-900 text-slate-500 border border-slate-805"
                    }`}>
                      {ord.status === OrderStatus.Shipped || ord.status === OrderStatus.Delivered ? "✓" : "2"}
                    </div>
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      ord.status === OrderStatus.Shipped || ord.status === OrderStatus.Delivered ? "text-white" : "text-slate-500"
                    }`}>In Transit</span>
                  </div>

                  {/* Bubble 3: Delivered */}
                  <div className="relative flex flex-col items-center gap-1.5 z-10 bg-[#111827] px-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black transition-all ${
                      ord.status === OrderStatus.Delivered
                        ? "bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)] animate-bounce-slow"
                        : "bg-slate-900 text-slate-50 relative border border-slate-805"
                    }`}>
                      {ord.status === OrderStatus.Delivered ? "✓" : "3"}
                    </div>
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      ord.status === OrderStatus.Delivered ? "text-emerald-400 font-bold" : "text-slate-500"
                    }`}>Parcel Delivered</span>
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
