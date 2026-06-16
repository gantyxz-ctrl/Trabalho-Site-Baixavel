import { createClient } from "@supabase/supabase-js";
import { Product, Order, OrderStatus } from "./types";

// Get raw values from environment variables
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

// Check if configured properly
export const isSupabaseConfigured = (): boolean => {
  return !!(
    supabaseUrl && 
    supabaseAnonKey && 
    supabaseUrl !== "" && 
    supabaseAnonKey !== "" &&
    !supabaseUrl.includes("YOUR_SUPABASE")
  );
};

export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// SQL instructions to instantiate tables easily in Supabase SQL editor
export const SUPABASE_SETUP_SQL = `-- 1. Create PRODUCTS table
create table if not exists products (
  id text primary key,
  name text not null,
  category text not null,
  price numeric not null,
  description text,
  rating numeric default 5.0,
  reviews_count integer default 0,
  icon_name text,
  colors jsonb default '[]'::jsonb,
  specs text[] default '{}'::text[],
  stock integer default 0,
  is_popular boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create ORDERS table
create table if not exists orders (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  shipping_address text not null,
  subtotal numeric not null,
  discount numeric default 0,
  total numeric not null,
  status text not null,
  payment_method text not null,
  items jsonb default '[]'::jsonb,
  created_at text not null,
  created_at_timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable standard security policies or disable RLS for direct client development bypass
alter table products enable row level security;
alter table orders enable row level security;

-- Setup public read policy for products
create policy "Allow public read access to products" on products
  for select using (true);

-- Setup public read policy for orders
create policy "Allow public read access to orders" on orders
  for select using (true);

-- Setup public insert policy for orders (shopper checkout)
create policy "Allow public inserts to orders" on orders
  for insert with check (true);

-- Setup public write capability for products (for catalog seeding)
create policy "Allow public adjustments to products" on products
  for all using (true) with check (true);
`;

/**
 * Service function to retrieve products.
 * If Supabase is connected, it fetches from there. If the table doesn't exist, it can seed it!
 */
export async function getProductsFromDatabase(fallbackProducts: Product[]): Promise<Product[]> {
  if (!supabase) {
    return fallbackProducts;
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.warn("Supabase products fetch failed, using mock data:", error.message);
      return fallbackProducts;
    }

    if (!data || data.length === 0) {
      // If table is empty, attempt to seed it automatically for convenience!
      console.log("No products found in live Supabase. Seeding metadata...");
      await seedProductsTable(fallbackProducts);
      return fallbackProducts;
    }

    // Map DB fields to TypeScript interfaces
    return data.map((item: any) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      price: Number(item.price),
      description: item.description,
      rating: Number(item.rating),
      reviewsCount: item.reviews_count,
      iconName: item.icon_name,
      colors: typeof item.colors === "string" ? JSON.parse(item.colors) : item.colors,
      specs: item.specs || [],
      stock: item.stock,
      isPopular: item.is_popular
    }));
  } catch (err) {
    console.error("Database connection runtime issue:", err);
    return fallbackProducts;
  }
}

/**
 * Seed helper to pre-fill the products table in Supabase
 */
async function seedProductsTable(products: Product[]) {
  if (!supabase) return;
  try {
    const payload = products.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description,
      rating: p.rating,
      reviews_count: p.reviewsCount,
      icon_name: p.iconName,
      colors: p.colors,
      specs: p.specs,
      stock: p.stock,
      is_popular: p.isPopular
    }));

    const { error } = await supabase.from("products").insert(payload);
    if (error) {
      console.warn("Auto-seeding products failed:", error.message);
    } else {
      console.log("Supabase product catalog seeded successfully!");
    }
  } catch (err) {
    console.error("Exception seeding products table:", err);
  }
}

/**
 * Service function to retrieve orders from Supabase
 */
export async function getOrdersFromDatabase(): Promise<Order[]> {
  if (!supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at_timestamp", { ascending: false });

    if (error) {
      console.warn("Supabase orders loading failed:", error.message);
      return [];
    }

    return (data || []).map((item: any) => ({
      id: item.id,
      items: typeof item.items === "string" ? JSON.parse(item.items) : item.items,
      subtotal: Number(item.subtotal),
      discount: Number(item.discount),
      total: Number(item.total),
      customerName: item.customer_name,
      customerEmail: item.customer_email,
      customerPhone: item.customer_phone || undefined,
      shippingAddress: item.shipping_address,
      status: item.status as OrderStatus,
      createdAt: item.createdAt || item.created_at,
      paymentMethod: item.payment_method
    }));
  } catch (err) {
    console.error("Exception loading orders:", err);
    return [];
  }
}

/**
 * Insert a completed shopping cart order to the Supabase database
 */
export async function saveOrderToDatabase(order: Order): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    // Standardize order details for DB row match
    const payload = {
      id: order.id,
      customer_name: order.customerName,
      customer_email: order.customerEmail,
      customer_phone: order.customerPhone || null,
      shipping_address: order.shippingAddress,
      subtotal: order.subtotal,
      discount: order.discount,
      total: order.total,
      status: order.status,
      payment_method: order.paymentMethod,
      items: order.items,
      created_at: order.createdAt
    };

    const { error } = await supabase.from("orders").insert([payload]);
    if (error) {
      console.error("Failed inserting order to Supabase:", error.message);
      throw error;
    }
    return true;
  } catch (err) {
    console.error("Exception during order upload:", err);
    return false;
  }
}

/**
 * Update an existing order status in Supabase (e.g. Processing -> Shipped -> Delivered)
 */
export async function updateOrderStatusInDatabase(orderId: string, status: OrderStatus): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", orderId);

    if (error) {
      console.error("Failed to update status in Supabase:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Exception updating order status:", err);
    return false;
  }
}

/**
 * Delete or reset orders database table records
 */
export async function clearOrdersInDatabase(): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    // Truncate all records from table
    const { error } = await supabase
      .from("orders")
      .delete()
      .neq("id", "trigger-all-records-to-match-arbitrary-string");

    if (error) {
      console.error("Failed cleaning orders from Supabase:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Exception flushing database table:", err);
    return false;
  }
}
