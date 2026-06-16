import React, { useState, useEffect } from "react";
import { 
  X, 
  Sparkles, 
  Tag, 
  ShieldCheck, 
  Terminal, 
  CreditCard, 
  Trash2,
  Lock,
  Plus,
  Copy
} from "lucide-react";

import { 
  Product, 
  Category, 
  CartItem, 
  Order, 
  OrderStatus, 
  SalesLog 
} from "./types";

import { PRODUCTS, generateRandomSalesLog } from "./utils";
import { 
  isSupabaseConfigured, 
  getProductsFromDatabase, 
  getOrdersFromDatabase, 
  saveOrderToDatabase, 
  updateOrderStatusInDatabase, 
  clearOrdersInDatabase,
  SUPABASE_SETUP_SQL 
} from "./supabaseClient";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MetricsGrid from "./components/MetricsGrid";
import ProductCatalog from "./components/ProductCatalog";
import ShoppingCartView from "./components/ShoppingCartView";
import OrderHistoryView from "./components/OrderHistoryView";
import SellerDashboard from "./components/SellerDashboard";
import SupabaseSetupWidget from "./components/SupabaseSetupWidget";

export default function App() {
  
  // States
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [activeTab, setActiveTab] = useState<string>("catalog");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  // Telemetry indicators
  const [activeVisitors, setActiveVisitors] = useState<number>(314);
  const [checkoutSLA, setCheckoutSLA] = useState<number>(99.98);

  // Commerce inventories
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [couponCodes, setCouponCodes] = useState<Record<string, number>>({
    "NEBULA20": 20,
    "SOUND15": 15,
    "WELCOME10": 10
  });

  // Livestream Logs
  const [logs, setLogs] = useState<SalesLog[]>([]);
  const [isLogsPaused, setIsLogsPaused] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // General Notification toast
  const [banner, setBanner] = useState<{ type: "success" | "info" | "warning"; message: string } | null>(null);

  // Developer static Keys for Key view
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [apiKeys, setApiKeys] = useState([
    { id: "key-1", name: "Stripe Webhook Gateway Key", prefix: "whsec_live_9a48...", scope: "Listen Payments", created: "4 days ago" },
    { id: "key-2", name: "Nebula Products CDN Auth Token", prefix: "neb_cdn_4c1d...", scope: "Read-only Assets", created: "2 weeks ago" },
    { id: "key-3", name: "Sandbox CLI Session Token", prefix: "neb_sandbox_cbd1...", scope: "Full Management", created: "Just now" }
  ]);

  // Seed baseline logs & historic order on boot
  useEffect(() => {
    // 1. Initial commerce logs
    const seedLogs: SalesLog[] = [];
    for (let i = 0; i < 15; i++) {
      seedLogs.push(generateRandomSalesLog());
    }
    setLogs(seedLogs);

    // 2. Load from Supabase Database
    async function initData() {
      const dbConfigured = isSupabaseConfigured();
      
      const loadedProducts = await getProductsFromDatabase(PRODUCTS);
      setProductsList(loadedProducts);

      if (dbConfigured) {
        const dbOrders = await getOrdersFromDatabase();
        
        // Push telemetry log for Supabase link
        const connectLog: SalesLog = {
          id: "sb-connect-" + Math.random(),
          timestamp: new Date().toTimeString().split(" ")[0],
          tag: "DATABASE",
          level: "SUCCESS",
          message: "ESTABLISHED CONNECTION TO SUPABASE REPOSITORY LIVE. Synced product catalog & historic ledgers."
        };
        setLogs((prev) => [connectLog, ...prev]);

        if (dbOrders && dbOrders.length > 0) {
          setOrders(dbOrders);
        } else {
          // pre-populate baseline query
          const initialOrderProduct = loadedProducts[0] || PRODUCTS[0];
          const initialOrder: Order = {
            id: "#NEB-5412",
            items: [{ product: initialOrderProduct, quantity: 1, selectedColor: "Titan Slate" }],
            subtotal: 249.00,
            discount: 0,
            total: 249.00,
            customerName: "Simone Santos",
            customerEmail: "simone.santos@tech.com",
            shippingAddress: "Rua das Flores, 420 - Pinheiros, São Paulo, Brazil",
            status: OrderStatus.Delivered,
            createdAt: "3 hrs ago",
            paymentMethod: "Visa Checkout Proxy"
          };
          await saveOrderToDatabase(initialOrder);
          setOrders([initialOrder]);
        }
      } else {
        // Fall back to baseline static
        const initialOrderProduct = PRODUCTS[0];
        const initialOrder: Order = {
          id: "#NEB-5412",
          items: [{ product: initialOrderProduct, quantity: 1, selectedColor: "Titan Slate" }],
          subtotal: 249.00,
          discount: 0,
          total: 249.00,
          customerName: "Simone Santos",
          customerEmail: "simone.santos@tech.com",
          shippingAddress: "Rua das Flores, 420 - Pinheiros, São Paulo, Brazil",
          status: OrderStatus.Delivered,
          createdAt: "3 hrs ago",
          paymentMethod: "Visa Checkout Proxy"
        };
        
        const infoLog: SalesLog = {
          id: "sb-empty-" + Math.random(),
          timestamp: new Date().toTimeString().split(" ")[0],
          tag: "DATABASE",
          level: "WARNING",
          message: "SUPABASE NOT LINKED: Operating in local sandbox mode. Configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to persist."
        };
        setLogs((prev) => [infoLog, ...prev]);
        setOrders([initialOrder]);
      }
    }
    
    initData();
  }, []);

  // System visitor drift & auto simulated order loop
  useEffect(() => {
    const interval = setInterval(() => {
      // Drift visitors count slightly
      setActiveVisitors((prev) => {
        const d = Math.floor((Math.random() - 0.5) * 16);
        return Math.max(20, Math.min(580, prev + d));
      });

      // Drifting SSL Checkout SLA slightly
      setCheckoutSLA((prev) => {
        if (Math.random() < 0.1) {
          const drift = (Math.random() - 0.5) * 0.15;
          return parseFloat(Math.max(97.2, Math.min(100, prev + drift)).toFixed(2));
        }
        return prev;
      });

      // Inject runtime guest telemetry log
      if (!isLogsPaused && Math.random() < 0.3) {
        const rl = generateRandomSalesLog();
        setLogs((prev) => [rl, ...prev].slice(0, 150));
      }

      // 10% Chance of background shopper auto checkout order if traffic is simulated!
      if (Math.random() < 0.08) {
        triggerSimulatedShopper();
      }

    }, 4500);

    return () => clearInterval(interval);
  }, [isLogsPaused]);

  // Notification Toast Helper
  const showNotification = (type: "success" | "info" | "warning", message: string) => {
    setBanner({ type, message });
    setTimeout(() => {
      setBanner((prev) => prev?.message === message ? null : prev);
    }, 4000);
  };

  // Add Item to cart
  const handleAddToCart = (product: Product, quantity: number, color: string) => {
    setCart((prevCart) => {
      const matchIndex = prevCart.findIndex(
        (it) => it.product.id === product.id && it.selectedColor === color
      );

      if (matchIndex > -1) {
        const updated = [...prevCart];
        updated[matchIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity, selectedColor: color }];
      }
    });

    showNotification(
      "success", 
      `Successfully added ${quantity}x '${product.name}' [${color}] variant to your cart.`
    );

    // Logs hook
    const buyLog: SalesLog = {
      id: "log-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toTimeString().split(" ")[0],
      tag: "CART",
      level: "INFO",
      message: `Shopper successfully buffered item to checkout queue: ${product.name} (${color})`
    };
    setLogs((prev) => [buyLog, ...prev]);
  };

  // Update Cart quantities
  const handleUpdateCartQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, color);
      return;
    }

    setCart((prev) =>
      prev.map((it) =>
        it.product.id === productId && it.selectedColor === color
          ? { ...it, quantity }
          : it
      )
    );
  };

  // Remove individual Item
  const handleRemoveCartItem = (productId: string, color: string) => {
    setCart((prev) =>
      prev.filter((it) => !(it.product.id === productId && it.selectedColor === color))
    );
    showNotification("info", "Filtered out item variant from compilation.");
  };

  // Action: Custom client checkout form submit
  const handleClientCheckout = (billingData: { 
    name: string; 
    email: string; 
    phone: string; 
    address: string; 
    couponCode: string; 
    discountAmount: number 
  }) => {
    
    const subtotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
    const shipping = subtotal > 150 ? 0 : 15.00;
    const finalTotal = subtotal - billingData.discountAmount + shipping;

    const newOrder: Order = {
      id: "#NEB-" + Math.floor(1000 + Math.random() * 9000),
      items: cart,
      subtotal,
      discount: billingData.discountAmount,
      total: finalTotal,
      customerName: billingData.name,
      customerEmail: billingData.email,
      customerPhone: billingData.phone,
      shippingAddress: billingData.address,
      status: OrderStatus.Processing,
      createdAt: "Just now",
      paymentMethod: "Stripe Secured CC Endpoint"
    };

    // Append Order
    setOrders((prev) => [newOrder, ...prev]);
    
    // Clear shopping cart
    setCart([]);
    
    // Switch to order tracking tab
    setActiveTab("orders");

    // Push secure billing telemetry logs
    const checkoutTimestamp = new Date().toTimeString().split(" ")[0];
    
    const logsToInject: SalesLog[] = [
      {
        id: "ch-log-1-" + Math.random(),
        timestamp: checkoutTimestamp,
        tag: "ORDER",
        level: "SUCCESS",
        message: `Stripe PaymentIntent authorized successfully. CS_Live_ID: cs_sandbox_${Math.random().toString(36).substr(2, 6)}`
      },
      {
        id: "ch-log-2-" + Math.random(),
        timestamp: checkoutTimestamp,
        tag: "SYSTEM",
        level: "INFO",
        message: `Compiled invoice of $${finalTotal.toFixed(2)} dispatched to webhook payload logs.`
      },
      {
        id: "ch-log-3-" + Math.random(),
        timestamp: checkoutTimestamp,
        tag: "ORDER",
        level: "INFO",
        message: `Order receipt compiled for delivery courier scheduling: Order ${newOrder.id}`
      }
    ];

    setLogs((prev) => [...logsToInject, ...prev]);
    showNotification("success", `Secure Checkout Succeeded! Your invoice order id is ${newOrder.id}.`);

    // Sync live to Database
    if (isSupabaseConfigured()) {
      saveOrderToDatabase(newOrder).then((success) => {
        if (success) {
          const syncLog: SalesLog = {
            id: "sb-sync-" + Math.random(),
            timestamp: checkoutTimestamp,
            tag: "DATABASE",
            level: "SUCCESS",
            message: `Order ${newOrder.id} successfully recorded in live Supabase ledger schema.`
          };
          setLogs((prev) => [syncLog, ...prev]);
        }
      });
    }
  };

  // Action: Simulate random Shopper checkout (similar to active sandbox outage checks!)
  const triggerSimulatedShopper = () => {
    const productsSource = productsList.length > 0 ? productsList : PRODUCTS;
    const randomProduct = productsSource[Math.floor(Math.random() * productsSource.length)];
    const chosenColor = randomProduct.colors[Math.floor(Math.random() * randomProduct.colors.length)];
    const names = ["Simone Santos", "Lucas Almeida", "John Maverick", "Kazuya Mishima", "Elena Rostova", "Devon Cole"];
    const emails = ["simone.santos@tech.com", "lucas.almeida@globo.com", "j.maverick@austin.edu", "mishima@zaibatsu.co", "elena.ros@berlin.de", "devon@cole.net"];
    const addresses = [
      "Rua das Flores, 420 - Pinheiros, São Paulo, Brazil",
      "Av. Rio Branco, 200 - Centro, Rio de Janeiro, Brazil",
      "124 E Westbury Lane, Austin, TX, USA",
      "5-1 Nihonbashi, Chuo-ku, Tokyo, Japan",
      "Karl-Liebknecht-Str. 12, Mitte, Berlin, Germany",
      "94 Princes St, Edinburgh, EH2 2ER, United Kingdom"
    ];

    const pickerIdx = Math.floor(Math.random() * names.length);
    const quantity = Math.random() < 0.25 ? 2 : 1;
    
    const subtotal = randomProduct.price * quantity;
    const finalTotal = subtotal > 150 ? subtotal : subtotal + 15.00;

    const mockOrder: Order = {
      id: "#NEB-" + Math.floor(1000 + Math.random() * 9000),
      items: [
        {
          product: randomProduct,
          quantity,
          selectedColor: chosenColor.name
        }
      ],
      subtotal,
      discount: 0,
      total: finalTotal,
      customerName: names[pickerIdx],
      customerEmail: emails[pickerIdx],
      shippingAddress: addresses[pickerIdx],
      status: OrderStatus.Processing,
      createdAt: "1 min ago",
      paymentMethod: "Stripe Simulated Gateway API"
    };

    setOrders((prev) => [mockOrder, ...prev]);

    const timestamp = new Date().toTimeString().split(" ")[0];
    const streamLogs: SalesLog[] = [
      {
        id: "sim-log-1-" + Math.random(),
        timestamp,
        tag: "ORDER",
        level: "SUCCESS",
        message: `Simulated background buy order succeeded! Shopper '${names[pickerIdx]}' bought ${quantity}x '${randomProduct.name}'`
      },
      {
        id: "sim-log-2-" + Math.random(),
        timestamp,
        tag: "SYSTEM",
        level: "INFO",
        message: `Webhook received payload: cs_live_${Math.random().toString(36).substr(2, 8)} [Paid: $${finalTotal.toFixed(2)}]`
      }
    ];

    setLogs((prev) => [...streamLogs, ...prev]);

    // Live link update
    if (isSupabaseConfigured()) {
      saveOrderToDatabase(mockOrder).then((success) => {
        if (success) {
          const dbLog: SalesLog = {
            id: "sb-sync-sim-" + Math.random(),
            timestamp,
            tag: "DATABASE",
            level: "INFO",
            message: `Simulated transaction matching ${mockOrder.id} successfully recorded in live Supabase ledger schema.`
          };
          setLogs((prev) => [dbLog, ...prev]);
        }
      });
    }
  };

  // Button Trigger: Simulate order with spin visual
  const handleSimulateVisitorOrder = () => {
    setIsSimulating(true);
    triggerSimulatedShopper();
    showNotification("success", "Simulated guest browser completed a secure check-out payload.");
    setTimeout(() => {
      setIsSimulating(false);
    }, 1200);
  };

  // Step order fulfillment status (Dev custom actions visualizer!)
  const handleAdvanceOrderStatus = async (orderId: string) => {
    let targetStatus: OrderStatus | null = null;

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          let nextStatus = ord.status;
          if (ord.status === OrderStatus.Processing) {
            nextStatus = OrderStatus.Shipped;
            showNotification("info", `Advanced order ${orderId} dispatch tracking to [In Transit].`);
            
            // Log hook
            const transitLog: SalesLog = {
              id: "transit-" + orderId + "-" + Math.random(),
              timestamp: new Date().toTimeString().split(" ")[0],
              tag: "SYSTEM",
              level: "SUCCESS",
              message: `Logistics tracking updated: Order ${orderId} dispatched [Carrier: FedEx Premium Express]`
            };
            setLogs((prev) => [transitLog, ...prev]);

          } else if (ord.status === OrderStatus.Shipped) {
            nextStatus = OrderStatus.Delivered;
            showNotification("success", `Advanced order ${orderId} parcel key is now [Complete/Delivered].`);

            // Log hook
            const deliveredLog: SalesLog = {
              id: "deliver-" + orderId + "-" + Math.random(),
              timestamp: new Date().toTimeString().split(" ")[0],
              tag: "SYSTEM",
              level: "SUCCESS",
              message: `Fulfillment closed. Package delivered for client: ${ord.customerName}`
            };
            setLogs((prev) => [deliveredLog, ...prev]);
          }

          targetStatus = nextStatus;
          return { ...ord, status: nextStatus };
        }
        return ord;
      })
    );

    // If connected, sync the update to Supabase
    if (isSupabaseConfigured() && targetStatus) {
      const success = await updateOrderStatusInDatabase(orderId, targetStatus);
      if (success) {
        const syncLog: SalesLog = {
          id: "sb-sync-status-" + orderId + "-" + Math.random(),
          timestamp: new Date().toTimeString().split(" ")[0],
          tag: "DATABASE",
          level: "SUCCESS",
          message: `Fulfillment status for order ${orderId} synced to Supabase as [${targetStatus}].`
        };
        setLogs((prev) => [syncLog, ...prev]);
      }
    }
  };

  // Merchant Voucher creator hook
  const handleAddCouponObj = (code: string, multiplierPercent: number) => {
    setCouponCodes((prev) => ({
      ...prev,
      [code]: multiplierPercent
    }));

    showNotification("success", `Coupon '${code}' created successfully (${multiplierPercent}% discount).`);

    const codeLog: SalesLog = {
      id: "promo-" + code,
      timestamp: new Date().toTimeString().split(" ")[0],
      tag: "SYSTEM",
      level: "SUCCESS",
      message: `Merchant created custom promotional voucher: Code '${code}' gives ${multiplierPercent}% off`
    };
    setLogs((prev) => [codeLog, ...prev]);
  };

  // Reset sandbox metrics
  const handleClearSalesData = async () => {
    setOrders([]);
    showNotification("info", "Merchant performance database flushed cleanly.");
    
    const resetLog: SalesLog = {
      id: "reset-log",
      timestamp: new Date().toTimeString().split(" ")[0],
      tag: "SYSTEM",
      level: "WARNING",
      message: "CLEARED TRANSACTION RECORDS: Merchant reset performance ledger variables."
    };
    setLogs([resetLog]);

    if (isSupabaseConfigured()) {
      const success = await clearOrdersInDatabase();
      if (success) {
        const syncLog: SalesLog = {
          id: "sb-flush-" + Math.random(),
          timestamp: new Date().toTimeString().split(" ")[0],
          tag: "DATABASE",
          level: "WARNING",
          message: "All order rows deleted from connected Supabase database table."
        };
        setLogs((prev) => [syncLog, ...prev]);
      }
    }
  };

  // Clipboard copy state helper
  const handleCopySecretKey = (secretId: string, txt: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedKeyId(secretId);
    setTimeout(() => setCopiedKeyId(null), 2000);
    showNotification("info", "Developer credentials copied to system buffer.");
  };

  // Create customized token
  const handleCreateDeveloperToken = () => {
    const formatPrefix = "whsec_" + Math.random().toString(36).substr(2, 6) + "_live...";
    const freshToken = {
      id: "key-" + (apiKeys.length + 1),
      name: `Custom Applet Webhook Token #${apiKeys.length + 1}`,
      prefix: formatPrefix,
      scope: "Listen Events",
      created: "Just now"
    };

    setApiKeys((prev) => [freshToken, ...prev]);
    showNotification("success", "Constructed new webhook secure proxy token key.");
  };

  // Total sales calculated on successful orders
  const grossTotalAmount = orders.reduce((acc, curr) => acc + curr.total, 0);

  // Cart total items count
  const cartItemTotalCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div 
      id="store-viewport-root"
      className={`relative w-full h-screen flex overflow-hidden transition-all duration-300 ${
        isDarkMode 
          ? "bg-[#0B0F19] text-[#F8FAFC]" 
          : "bg-[#F8FAFC] text-[#111827]"
      }`}
    >
      
      {/* Transient Notification Banner Alert */}
      {banner && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in border max-w-sm backdrop-blur-md bg-[#111827]/95 text-white border-[#7C3AED]/40">
          <div className="p-1 rounded bg-[#7C3AED]/20 text-[#7C3AED]">
            <Sparkles size={16} />
          </div>
          <div className="flex-1 text-xs">
            <span className="font-extrabold text-[10px] uppercase font-mono tracking-wider block text-slate-500">Storefront Notice</span>
            <span>{banner.message}</span>
          </div>
          <button 
            onClick={() => setBanner(null)} 
            className="text-slate-500 hover:text-white transition-all cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Dynamic Sidebar */}
      <Sidebar 
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItemTotalCount}
        ordersCount={orders.length}
        searchFilter={searchFilter}
        setSearchFilter={setSearchFilter}
      />

      {/* Main Panel Content Container */}
      <div className="flex-1 flex flex-col relative h-full overflow-hidden">
        
        {/* Dynamic Header */}
        <Header 
          isDarkMode={isDarkMode}
          selectedCategoryFilter={selectedCategory}
          setSelectedCategoryFilter={setSelectedCategory}
          onSimulateOrder={handleSimulateVisitorOrder}
          isSimulating={isSimulating}
          cartCount={cartItemTotalCount}
          setActiveTab={setActiveTab}
        />

        {/* Content scrolling grid */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto pb-24 relative">
          
          {/* Subtle violet glowing element for sleek SaaS appearance */}
          <div className="absolute top-0 right-0 w-[420px] h-[400px] bg-[#7C3AED] opacity-5 rounded-full blur-[140px] pointer-events-none" />

          {/* TAB 1: Product Grid Showcase */}
          {activeTab === "catalog" && (
            <div className="space-y-6">
              
              {/* Core metrics bar showing overall volume */}
              <MetricsGrid 
                isDarkMode={isDarkMode}
                activeVisitors={activeVisitors}
                setActiveVisitors={setActiveVisitors}
                grossSales={grossTotalAmount}
                checkoutSLA={checkoutSLA}
              />

              <ProductCatalog 
                isDarkMode={isDarkMode}
                products={productsList}
                onAddToCart={handleAddToCart}
                searchFilter={searchFilter}
                selectedCategory={selectedCategory}
              />

            </div>
          )}

          {/* TAB 2: Shopping Cart */}
          {activeTab === "cart" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Compiled Shopping Cart</h3>
                <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                  Review device quantities, add discount codes, and execute simulated payments securely.
                </p>
              </div>

              <ShoppingCartView 
                isDarkMode={isDarkMode}
                cartItems={cart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveCartItem}
                onCheckout={handleClientCheckout}
                showNotification={showNotification}
              />
            </div>
          )}

          {/* TAB 3: Delivery Receipts / Orders Ledger */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Active Deliveries Dispatch Tracker</h3>
                <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                  Track active shipping carriers and package logistics in real-time.
                </p>
              </div>

              <OrderHistoryView 
                isDarkMode={isDarkMode}
                orders={orders}
                onAdvanceOrderStatus={handleAdvanceOrderStatus}
              />
            </div>
          )}

          {/* TAB 4: Merchant performance dashboard */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Merchant Telemetry</h3>
                <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                  Audit analytical bento structures, design code coupons, and reset transaction blocks.
                </p>
              </div>

              <SellerDashboard 
                isDarkMode={isDarkMode}
                orders={orders}
                activeVisitors={activeVisitors}
                setActiveVisitors={setActiveVisitors}
                onAddCoupon={handleAddCouponObj}
                onClearSalesData={handleClearSalesData}
                couponCodes={couponCodes}
              />
            </div>
          )}

          {/* TAB 5: Webhooks & Credentials API Keys */}
          {activeTab === "api-keys" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Credentials & Webhook Keys</h3>
                  <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                    Sync webhook signatures to securely configure automated backend dispatch flows.
                  </p>
                </div>
                <button
                  onClick={handleCreateDeveloperToken}
                  className="bg-[#7C3AED] hover:bg-[#5B21B6] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all shadow cursor-pointer"
                >
                  Create Sign Hook Key
                </button>
              </div>

              {/* Developer credentials cells */}
              <div className="space-y-4">
                {apiKeys.map((key) => (
                  <div 
                    key={key.id}
                    className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-all ${
                      isDarkMode ? "bg-[#111827] border-[#1E293B]" : "bg-white border-[#E2E8F0]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded bg-purple-500/10 text-[#7C3AED] border border-purple-500/30">
                        <Lock size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm tracking-tight">{key.name}</h4>
                        <p className={`text-[11px] ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                          Created {key.created} • Access Scope: <span className="font-bold text-purple-400 capitalize">{key.scope}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#94A3B8] border border-slate-800 px-3 py-1.5 rounded-md bg-[#0B0F19]">
                        {key.prefix}
                      </span>
                      <button
                        onClick={() => handleCopySecretKey(key.id, key.prefix)}
                        className={`p-2 rounded border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          copiedKeyId === key.id
                            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                            : "bg-[#0B0F19] border-[#1E293B] text-[#94A3B8] hover:text-white"
                        }`}
                        title="Copy key"
                      >
                        <Copy size={13} />
                        <span>{copiedKeyId === key.id ? "Secured!" : "Copy"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 text-indigo-400 p-4 rounded-xl flex items-start gap-3 text-xs leading-normal">
                <Lock size={16} className="mt-0.5 shrink-0" />
                <div className="space-y-1 text-slate-350">
                  <span className="font-bold text-amber-500 block">PCI-DSS Token Best-Practices</span>
                  <p>
                    Always execute credentials inside backend sandbox wrappers like <code className="px-1 py-0.5 rounded bg-slate-900 font-mono text-[10px]">process.env.STRIPE_SECRET_KEY</code>. Never hardcode keys directly to client states to ensure absolute security integration.
                  </p>
                </div>
              </div>

              <SupabaseSetupWidget isDarkMode={isDarkMode} />
            </div>
          )}

          {/* TAB 6: Core Logs Webhook Stream */}
          {activeTab === "logs" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Active Payments Stream Shell</h3>
                  <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                    Listen to live billing triggers, cart caching callbacks, and carrier shipping dispatch logs.
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLogsPaused(!isLogsPaused)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      isLogsPaused
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        : "bg-slate-900 border-slate-805 text-slate-400 hover:text-white"
                    }`}
                  >
                    {isLogsPaused ? "Resume Live Socket" : "Pause Pipeline Stream"}
                  </button>

                  <button
                    onClick={() => setLogs([])}
                    className="bg-rose-500/10 text-rose-400 border border-rose-550/20 hover:bg-rose-500/25 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Clear Console
                  </button>
                </div>
              </div>

              {/* Terminal window view */}
              <div className="border border-slate-805 rounded-xl overflow-hidden shadow-2xl flex flex-col text-white font-mono text-[11px] leading-relaxed bg-[#0B0F19] h-[500px]">
                
                {/* Header terminal controls */}
                <div className="bg-slate-900 border-b border-slate-805/45 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    <div className="w-[1.5px] h-3.5 bg-slate-800 mx-1.5" />
                    <span className="text-slate-450 text-[10px] uppercase font-bold tracking-wider">
                      nebula-commerce-shell: ~webhook-stream/live
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">● ONLINE SOCKET</span>
                </div>

                {/* Log entries lists */}
                <div className="flex-1 p-5 overflow-y-auto space-y-1">
                  {logs.length === 0 ? (
                    <div className="text-center py-24 text-slate-500">
                      <p>&gt;_ Payment pipeline log stream is currently empty.</p>
                      <p className="text-[10px] mt-1 text-slate-650">Checkout an item, create voucher coupons, or trigger Shopper Simulations to populate live hooks...</p>
                    </div>
                  ) : (
                    logs.map((log) => {
                      // Level colors
                      const levelColors = {
                        INFO: "text-cyan-400",
                        SUCCESS: "text-emerald-400 font-extrabold",
                        WARNING: "text-amber-400 font-semibold",
                        CRITICAL: "text-rose-400 font-black"
                      };

                      const badgeStyles = {
                        INFO: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
                        SUCCESS: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                        WARNING: "bg-amber-500/10 text-amber-500 border-amber-500/20",
                        CRITICAL: "bg-rose-500/10 text-rose-400 border-rose-500/20"
                      };

                      return (
                        <div 
                          key={log.id}
                          className="py-1 px-2 border-b border-slate-900/60 border-dashed rounded hover:bg-slate-900/40 transition-all flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 text-slate-300"
                        >
                          <span className="text-slate-600 select-none min-w-[75px] font-semibold">{log.timestamp}</span>
                          <span className="text-purple-400 font-bold select-none min-w-[65px] truncate">[{log.tag}]</span>
                          
                          <span className={`px-1.5 py-0.2 rounded border text-[9px] text-center uppercase tracking-wider font-bold select-none min-w-[65px] ${badgeStyles[log.level]}`}>
                            {log.level}
                          </span>

                          <span className={`flex-1 break-all ${levelColors[log.level]}`}>
                            {log.message}
                          </span>
                        </div>
                      );
                    })
                  )}

                  {!isLogsPaused && (
                    <div className="text-slate-600 p-2 text-[10px] flex items-center gap-2 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                      <span>Listening live payload pipeline hooks...</span>
                    </div>
                  )}
                </div>

                {/* Footer bar */}
                <div className="bg-slate-900 px-5 py-2 border-t border-slate-805/45 text-[10px] text-slate-500 flex justify-between tracking-wider font-semibold">
                  <span>SSL TERMINAL PROXY v1.42</span>
                  <span>BUFFER: 150 EVENTS</span>
                  <span>SYSTEM_CODE: COMP_SECURED</span>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
