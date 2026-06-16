import React, { useState } from "react";
import { 
  ShoppingCart, 
  Trash2, 
  Minus, 
  Plus, 
  Tag, 
  CreditCard, 
  Gift, 
  ArrowRight,
  Sparkles,
  Percent,
  TrendingDown,
  Info
} from "lucide-react";
import { CartItem, Product } from "../types";
import { COUPONS } from "../utils";

interface ShoppingCartViewProps {
  isDarkMode: boolean;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, selectedColor: string, quantity: number) => void;
  onRemoveItem: (productId: string, selectedColor: string) => void;
  onCheckout: (billingData: { name: string; email: string; phone: string; address: string; couponCode: string; discountAmount: number }) => void;
  showNotification: (type: "success" | "info" | "warning", message: string) => void;
}

export default function ShoppingCartView({
  isDarkMode,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  showNotification
}: ShoppingCartViewProps) {
  
  // Coupon state
  const [couponInput, setCouponInput] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);

  // checkout form state
  const [name, setName] = useState<string>("Jordan Duarte");
  const [email, setEmail] = useState<string>("midnight.later2002@gmail.com");
  const [phone, setPhone] = useState<string>("+55 11 98765-4321");
  const [address, setAddress] = useState<string>("Av. Paulista, 1000 - Bela Vista, São Paulo, Brazil");

  // Validate voucher
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponInput.trim().toUpperCase();
    if (COUPONS[cleanCode] !== undefined) {
      setAppliedCoupon(cleanCode);
      setDiscountPercent(COUPONS[cleanCode]);
      showNotification("success", `Coupon '${cleanCode}' verified! Applied ${COUPONS[cleanCode]}% off your total.`);
      setCouponInput("");
    } else {
      showNotification("warning", `Voucher code '${cleanCode}' is invalid or expired.`);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountPercent(0);
    showNotification("info", "Promo voucher removed from purchase subtotal.");
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const discountAmount = parseFloat(((subtotal * discountPercent) / 100).toFixed(2));
  const shippingAmount = subtotal > 150 ? 0 : 15.00; // free shipping over $150
  const total = subtotal - discountAmount + shippingAmount;

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      showNotification("warning", "Your shopping cart is currently empty.");
      return;
    }
    
    onCheckout({
      name,
      email,
      phone,
      address,
      couponCode: appliedCoupon || "",
      discountAmount
    });
  };

  return (
    <div id="shopping-cart-panel" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Items List (Left Side) */}
      <div className="lg:col-span-2 space-y-4">
        <div className={`p-4 rounded-xl border flex items-center justify-between ${
          isDarkMode ? "bg-slate-900/60 border-slate-805" : "bg-slate-50 border-slate-200"
        }`}>
          <div className="flex items-center gap-2">
            <ShoppingCart size={16} className="text-[#7C3AED]" />
            <span className="text-xs font-bold uppercase tracking-wider">Cart Package Contents</span>
          </div>
          <span className="text-xs font-mono text-slate-400 font-semibold">({cartItems.length} styles added)</span>
        </div>

        {cartItems.length === 0 ? (
          <div className={`p-16 border border-dashed rounded-xl text-center flex flex-col items-center justify-center ${
            isDarkMode ? "border-slate-800" : "border-slate-300"
          }`}>
            <ShoppingCart size={48} className="text-[#475569] mb-4 animate-bounce-slow" />
            <h5 className="font-bold text-[#E2E8F0]">No devices added yet</h5>
            <p className="text-xs text-[#94A3B8] mt-1 max-w-sm leading-normal">
              Explore our tech catalog and add high-fidelity acoustic headphones or premium smart devices to compile your cart.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item, idx) => {
              const p = item.product;
              return (
                <div 
                  key={`${p.id}-${item.selectedColor}`}
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                    isDarkMode ? "bg-[#111827] border-[#1E293B]" : "bg-white border-[#E2E8F0]"
                  }`}
                >
                  {/* Left product details */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-slate-900/40 border border-slate-800 flex items-center justify-center text-rose-400 shrink-0 select-none">
                      <Sparkles size={20} className="text-[#A78BFA]" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-xs text-inherit leading-snug">{p.name}</h4>
                      <div className="flex flex-wrap items-center gap-2 text-[10px]">
                        <span className="text-slate-500 font-semibold uppercase">{p.category}</span>
                        <span className="text-slate-650 font-medium">•</span>
                        <span className="text-slate-400">Finish: <span className="text-purple-400 capitalize font-medium">{item.selectedColor}</span></span>
                      </div>
                    </div>
                  </div>

                  {/* Right quantity selectors & pricing */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t border-dashed border-slate-800/40 sm:border-t-0">
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1 bg-slate-900/60 dark:bg-slate-950/60 p-1 border border-slate-800/45 rounded-md">
                      <button
                        onClick={() => onUpdateQuantity(p.id, item.selectedColor, item.quantity - 1)}
                        className={`p-1 rounded text-[#94A3B8] hover:text-white hover:bg-slate-800/80 cursor-pointer`}
                      >
                        <Minus size={11} />
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-black text-purple-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(p.id, item.selectedColor, item.quantity + 1)}
                        className="p-1 rounded text-[#94A3B8] hover:text-white hover:bg-slate-800/80 cursor-pointer"
                      >
                        <Plus size={11} />
                      </button>
                    </div>

                    {/* Unit/Total price */}
                    <div className="text-right min-w-[80px]">
                      <span className="block text-xs font-black text-inherit">
                        ${(p.price * item.quantity).toFixed(2)}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[9px] text-[#94A3B8] font-mono leading-none">
                          ${p.price.toFixed(2)} each
                        </span>
                      )}
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => onRemoveItem(p.id, item.selectedColor)}
                      className={`p-1.5 rounded transition-all cursor-pointer ${
                        isDarkMode 
                          ? "hover:bg-red-950/40 text-slate-500 hover:text-red-400" 
                          : "hover:bg-red-50 text-slate-400 hover:text-red-650"
                      }`}
                      title="Remove product"
                    >
                      <Trash2 size={13} />
                    </button>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pricing / Checkout Summary (Right Side) */}
      <div className="space-y-6">
        
        {/* Checkout Billing Card */}
        <div className={`p-5 rounded-xl border flex flex-col ${
          isDarkMode ? "bg-[#111827] border-[#1E293B] text-white" : "bg-white border-[#E2E8F0] text-black"
        }`}>
          <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-[#94A3B8] flex items-center gap-1.5 border-b border-slate-800/30 pb-2">
            <CreditCard size={13} className="text-[#7C3AED]" />
            <span>Secure Invoice Details</span>
          </h4>

          {/* Checkout billing form */}
          <form onSubmit={handleSubmitCheckout} className="space-y-3 flex-1 flex flex-col">
            
            {/* Input Name */}
            <div>
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                Cardholder Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full text-xs font-semibold px-3 py-2 rounded border outline-none transition-all ${
                  isDarkMode
                    ? "bg-[#0B0F19] border-slate-800 text-white focus:border-[#7C3AED]"
                    : "bg-slate-50 border-slate-205 text-black focus:border-[#7C3AED]"
                }`}
              />
            </div>

            {/* Input Email */}
            <div>
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                Receipt Delivery Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full text-xs font-mono px-3 py-2 rounded border outline-none transition-all ${
                  isDarkMode
                    ? "bg-[#0B0F19] border-slate-800 text-white focus:border-[#7C3AED]"
                    : "bg-slate-50 border-slate-205 text-black focus:border-[#7C3AED]"
                }`}
              />
            </div>

            {/* Input Shipping Address */}
            <div>
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                Worldwide Physical Address
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`w-full text-xs font-semibold px-3 py-2 rounded border outline-none transition-all resize-none ${
                  isDarkMode
                    ? "bg-[#0B0F19] border-slate-800 text-white focus:border-[#7C3AED]"
                    : "bg-slate-50 border-slate-205 text-black focus:border-[#7C3AED]"
                }`}
              />
            </div>

            {/* Simulated Voucher Input */}
            <div className="pt-2">
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                Have a coupon voucher?
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-1.5 px-3 bg-[#7C3AED]/10 rounded border border-[#7C3AED]/20 text-xs text-[#A78BFA] font-bold">
                  <div className="flex items-center gap-1.5">
                    <Percent size={11} />
                    <span>{appliedCoupon} ({discountPercent}% applied)</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={handleRemoveCoupon} 
                    className="text-slate-400 hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className={`flex rounded items-center border p-1 ${
                  isDarkMode ? "bg-[#0B0F19] border-slate-800 text-white focus-within:border-[#7C3AED]" : "bg-slate-50 border-slate-205 focus-within:border-[#7C3AED]"
                }`}>
                  <input
                    type="text"
                    placeholder="e.g. NEBULA20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="bg-transparent border-none outline-none text-xs w-full px-2 uppercase font-mono tracking-wider text-inherit"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="bg-[#1E293B] border border-slate-700/30 text-[10px] font-bold uppercase rounded px-3 py-1 bg-opacity-70 hover:bg-slate-800"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            {/* Calculations summaries */}
            <div className="pt-4 border-t border-dashed border-slate-800/40 space-y-2 text-xs text-[#94A3B8] font-semibold">
              <div className="flex justify-between">
                <span>Vibe devices subtotal:</span>
                <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-400">
                  <span>Voucher Discount:</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Courier:</span>
                <span className="font-mono text-white">
                  {shippingAmount === 0 ? (
                    <span className="text-emerald-400 font-bold uppercase">Free Shipping</span>
                  ) : (
                    `$${shippingAmount.toFixed(2)}`
                  )}
                </span>
              </div>
              
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-805/30 text-white font-extrabold">
                <span className="text-xs">Final Total Rate:</span>
                <span className="text-xl font-black text-rose-400 font-mono">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Checkout Submit Trigger */}
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className={`w-full mt-4 py-2.5 rounded-lg text-xs font-black uppercase transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                cartItems.length === 0
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-650 via-indigo-600 to-[#7C3AED] hover:opacity-90 active:scale-95 text-white"
              }`}
            >
              <ShoppingCart size={13} className="shrink-0" />
              <span>Simulate Stripe Checkout</span>
              <ArrowRight size={13} className="shrink-0" />
            </button>

          </form>

        </div>

        {/* Security advisory */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl flex items-start gap-2.5 text-xs">
          <Info size={14} className="mt-0.5 shrink-0" />
          <p className="text-slate-400">
            <strong>Stripe Security Sandbox:</strong> Order actions execute inside an Isolated SSL handshaking mock. Absolutely no live banking data is captured, and transactions are securely printed to the local developer transaction log node.
          </p>
        </div>

      </div>

    </div>
  );
}
