export enum Category {
  Audio = "Audio & Sound",
  Wearables = "Wearables & IoT",
  Power = "Power & Charging",
  Accessories = "Workspace Gears"
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  rating: number;
  reviewsCount: number;
  iconName: string; // Name of Lucide icon to render as high-fidelity vector mock
  colors: { name: string; hex: string }[];
  specs: string[];
  stock: number;
  isPopular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export enum OrderStatus {
  Processing = "Processing",
  Shipped = "Shipped",
  Delivered = "Delivered",
  Pending = "Payment Pending"
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: string;
}

export interface SalesLog {
  id: string;
  timestamp: string;
  tag: "ORDER" | "REFUND" | "CART" | "SYSTEM" | "DATABASE";
  level: "INFO" | "WARNING" | "SUCCESS" | "CRITICAL";
  message: string;
}
