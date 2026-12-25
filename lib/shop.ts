import { publicClient } from "@/lib/supabase/public";
import { read } from "@/lib/backup";

export const PRODUCT_STATUSES = [
  { value: "hidden", label: "Hidden (only you)" },
  { value: "coming_soon", label: "Coming soon" },
  { value: "live", label: "On sale" },
] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number]["value"];

export type Product = {
  id: string; slug: string; title: string; kind: string; tagline: string | null; description: string | null;
  includes: string[]; price_ngn: number | null; price_usd: number | null; cover_url: string | null; images: string[];
  status: ProductStatus; sort_order: number; updated_at: string;
};

export const MAX_DOWNLOADS = 5; // how many times one order can download its file

export const naira = (n: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
export const dollars = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

export async function getProducts(): Promise<Product[]> {
  const sb = publicClient();
  if (!sb) return [];
  return (await read<Product[] | null>(sb.from("products").select("*").neq("status", "hidden")
    .order("sort_order").order("created_at", { ascending: false }), (copy) => copy.products)) ?? [];
}

export async function getProduct(slug: string): Promise<Product | null> {
  const sb = publicClient();
  if (!sb) return null;
  return read<Product | null>(sb.from("products").select("*").eq("slug", slug).neq("status", "hidden").maybeSingle(),
    (copy) => copy.products.find((x) => x.slug === slug) ?? null);
}
