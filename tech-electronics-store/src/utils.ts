import { Product, Category, SalesLog } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Nebula Astra ANC Headphones",
    category: Category.Audio,
    price: 249.00,
    description: "Experience absolute acoustic purity. Featuring premium hybrid active noise cancellation, custom-tuned 40mm beryllium drivers, and a breathtaking 70-hour runtime with fast charge telemetry.",
    rating: 4.9,
    reviewsCount: 142,
    iconName: "Headphones",
    colors: [
      { name: "Titan Slate", hex: "#475569" },
      { name: "Cosmic Black", hex: "#0F172A" },
      { name: "Stellar Silver", hex: "#E2E8F0" },
      { name: "Nebula Purple", hex: "#7C3AED" }
    ],
    specs: [
      "42dB Hybrid Active Noise Cancellation",
      "70h Playback (45h ANC Mode On)",
      "Beryllium-Coated 40mm Audio Driver",
      "Low Latency AptX Adaptive & Bluetooth 5.3"
    ],
    stock: 28,
    isPopular: true
  },
  {
    id: "prod-2",
    name: "Nebula Pulse Earbuds Pro",
    category: Category.Audio,
    price: 139.99,
    description: "Compact form factor with studio-grade sound. Dynamic dual drivers deliver tight bass response and high-end clarity. Designed for water-resistant sports adventures and clear voice pickup.",
    rating: 4.8,
    reviewsCount: 96,
    iconName: "Bluetooth",
    colors: [
      { name: "Electric Nebula", hex: "#8B5CF6" },
      { name: "Polar White", hex: "#F8FAFC" },
      { name: "Stealth Black", hex: "#1E293B" }
    ],
    specs: [
      "Waterproofing IPX7 rating",
      "Dual balanced armature drivers",
      "In-Ear touch-control pad loops",
      "Wireless Qi charge-case capable"
    ],
    stock: 45,
    isPopular: false
  },
  {
    id: "prod-3",
    name: "Nebula Zenith Smartwatch",
    category: Category.Wearables,
    price: 199.50,
    description: "A premium smartwatch featuring an outdoor-readable AMOLED glass, multi-band GPS tracking, bio-metric telemetry, and a sleek titanium aerospace chassis.",
    rating: 4.7,
    reviewsCount: 88,
    iconName: "Watch",
    colors: [
      { name: "Stealth Gray", hex: "#334155" },
      { name: "Sunset Orange", hex: "#EA580C" },
      { name: "Lunar Crimson", hex: "#DC2626" }
    ],
    specs: [
      "Aerospace Grade Titanium Case",
      "Multi-Band satellite precision GPS",
      "SpO2 & continuous heart-rate scanner",
      "14 days continuous battery runtime"
    ],
    stock: 12,
    isPopular: true
  },
  {
    id: "prod-4",
    name: "SolarCharge GaN Pro 140W",
    category: Category.Power,
    price: 69.00,
    description: "Next-gen Gallium Nitride high-frequency chip architecture. Efficiently juice up three devices at once. Backed by real-time heat dispersion protocols.",
    rating: 4.9,
    reviewsCount: 224,
    iconName: "BatteryCharging",
    colors: [
      { name: "Liquid Purple", hex: "#8A5CF6" },
      { name: "Charcoal Grey", hex: "#1F2937" }
    ],
    specs: [
      "3-Port Layout (2x USB-C, 1x USB-A)",
      "Gallium Nitride high-frequency chip",
      "Compatible with PD3.1 & PPS",
      "Sub-40°C heat-dispersion architecture"
    ],
    stock: 130,
    isPopular: false
  },
  {
    id: "prod-5",
    name: "Nebula Vortex Desk Mount",
    category: Category.Accessories,
    price: 49.00,
    description: "Optimize your desk layouts. Built from heavy-gauge powder-coated alloy with quick-release gas-spring arms supporting screens up to 34 inches.",
    rating: 4.6,
    reviewsCount: 38,
    iconName: "Cpu",
    colors: [
      { name: "Space Black", hex: "#111827" },
      { name: "Anodized Silver", hex: "#94A3B8" }
    ],
    specs: [
      "Supports 17\" to 34\" Screens",
      "Fluid gas-spring counter balance",
      "Universal VESA adapter plates",
      "Integrated under-arm cable conduits"
    ],
    stock: 19,
    isPopular: false
  },
  {
    id: "prod-6",
    name: "SoundCast Space Soundbar",
    category: Category.Audio,
    price: 329.99,
    description: "Transform your living area or gaming studio. Custom spatial audio dispersion bounces sound-beams around walls for simulated 3D surround audio.",
    rating: 4.8,
    reviewsCount: 52,
    iconName: "Volume2",
    colors: [
      { name: "Obsidian Black", hex: "#020617" },
      { name: "Titanium Silver", hex: "#64748B" }
    ],
    specs: [
      "Built-in Dolby Atmos Decoder",
      "eARC HDMI optical connection",
      "Wireless 8\" standalone subwoofer",
      "Integrated digital visual clock"
    ],
    stock: 9,
    isPopular: true
  }
];

export const COUPONS: Record<string, number> = {
  "NEBULA20": 20, // 20% off
  "SOUND15": 15,  // 15% off
  "WELCOME10": 10 // 10% off
};

const LOG_INFOS = [
  "Session connection opened from client guest-session-710",
  "Product catalog items synchronised successfully with cloud CDN",
  "Coupon validation check passed: active eligibility",
  "Cart state synced to local storage database cache",
  "Stock registry query complete for SKU: astra-anc-slate",
  "Shipping rate quote recalculated from carrier gateway api",
  "Refund policy dialog requested by Jordan Duarte",
  "Live currency exchange rate updated: USD to EUR parity"
];

const LOG_SUCCESSES = [
  "Payment authorized successfully via Stripe. Session ref: cs_live_948",
  "Invoice generated and dispatched to: midnight.later2002@gmail.com",
  "Shipping label generated for Order #NEB-7128 [Carrier: FedEx]",
  "Discount code 'NEBULA20' successfully verified and applied to subtotal",
  "Order #NEB-9023 updated to status 'Delivered'",
  "Re-provisioned product stock limits; quantity alert cleared for smartwatch",
  "Refund completed for Order ID: #NEB-1082 ($49.00 returned to visa)"
];

const LOG_WARNINGS = [
  "Cart abandoned timeout approaching for visitor checkout session #912",
  "GaN charger inventory approaching safety reserve threshold level (<10 left)",
  "Unusual geo-location IP trigger during cart checkout session #482",
  "Payment authorization retry: Timeout on Visa 3-D Secure validation API",
  "Discount code expired error displayed for key 'VINTAGE10'"
];

const LOG_CRITICALS = [
  "Stripe webhook signature validation failed. Origin rejected.",
  "Failed to load inventory warehouse registry (network cluster timeout)",
  "Database deadlock during inventory write locking - transaction rolled back",
  "Mailer daemon queue size exceeded. Order emails queued.",
  "SSL certificate warning: secure tunnel re-handshake initiated"
];

export function generateRandomSalesLog(): SalesLog {
  const rand = Math.random();
  let tag: "ORDER" | "REFUND" | "CART" | "SYSTEM" = "SYSTEM";
  let level: "INFO" | "WARNING" | "SUCCESS" | "CRITICAL" = "INFO";
  let message = "";

  if (rand < 0.5) {
    level = "INFO";
    tag = "CART";
    message = LOG_INFOS[Math.floor(Math.random() * LOG_INFOS.length)];
  } else if (rand < 0.75) {
    level = "SUCCESS";
    tag = "ORDER";
    message = LOG_SUCCESSES[Math.floor(Math.random() * LOG_SUCCESSES.length)];
  } else if (rand < 0.92) {
    level = "WARNING";
    tag = "SYSTEM";
    message = LOG_WARNINGS[Math.floor(Math.random() * LOG_WARNINGS.length)];
  } else {
    level = "CRITICAL";
    tag = "REFUND";
    message = LOG_CRITICALS[Math.floor(Math.random() * LOG_CRITICALS.length)];
  }

  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0");

  return {
    id: "sales-log-" + Math.random().toString(36).substr(2, 9),
    timestamp: timeStr,
    tag,
    level,
    message
  };
}
