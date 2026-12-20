import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase environment variables are missing. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
  );
}

export const supabase = createClient(
  supabaseUrl ?? "https://placeholder.supabase.co",
  supabaseAnonKey ?? "placeholder-key",
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

export interface OrderInsertPayload {
  product_name: string;
  pack: string;
  first_name: string;
  last_name: string;
  phone: string;
  whatsapp_phone: string | null;
  address: string;
  state: string;
  country: "Kenya";
  status: "pending";
}

export async function submitOrderToSupabase(payload: OrderInsertPayload) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Database configuration is missing. Please contact support."
    );
  }

  // Note: RLS on public.health_orders allows INSERT only (no SELECT for anon),
  // so we intentionally omit `.select()` to prevent an RLS read error.
  const { error } = await supabase.from("health_orders").insert([payload]);

  if (error) {
    console.error("Supabase order insert error:", error);
    throw new Error(
      error.message || "Could not submit your order. Please try again."
    );
  }

  return { success: true };
}

