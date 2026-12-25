import { publicClient } from "@/lib/supabase/public";
import { read } from "@/lib/backup";

export type CalcKey = "design" | "web" | "ai";

export const CALCULATORS: { key: CalcKey; label: string; path: string }[] = [
  { key: "design", label: "Design Studio", path: "/design" },
  { key: "web", label: "Web & SEO", path: "/web" },
  { key: "ai", label: "AI & Automation", path: "/ai" },
];

export type CalcOption = {
  id: string; name: string; description: string | null;
  price_usd: number | null; // null = "On request"
  price_ngn: number | null; // Naira price for clients in Nigeria; null = convert the USD price with the rate in Settings
  unit: string | null; features: string[]; billing: "one_off" | "monthly";
};
export type CalcStep = {
  id: string; title: string; kind: "single" | "multi" | "quantity";
  none_label: string | null; none_note: string | null; options: CalcOption[];
};

type RawOption = Omit<CalcOption, "price_usd" | "price_ngn"> & { published: boolean; sort_order: number; price_usd: number | string | null; price_ngn: number | string | null };
type RawStep = Omit<CalcStep, "options"> & { options: RawOption[] | null };

export async function getCalculator(key: CalcKey): Promise<CalcStep[]> {
  const sb = publicClient();
  if (!sb) return [];
  const data = await read<RawStep[] | null>(sb.from("calc_steps")
    .select("id, title, kind, none_label, none_note, sort_order, options:calc_options(id, name, description, price_usd, price_ngn, unit, features, billing, published, sort_order)")
    .eq("calculator", key).eq("published", true).order("sort_order"), (copy) => copy.calcSteps.filter((x) => x.calculator === key));

  return (data ?? [])
    .map((s) => ({
      ...s,
      options: (s.options ?? [])
        .filter((o) => o.published)
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((o) => ({
          id: o.id, name: o.name, description: o.description, unit: o.unit, billing: o.billing,
          price_usd: o.price_usd === null || o.price_usd === "" ? null : Number(o.price_usd),
          price_ngn: o.price_ngn === null || o.price_ngn === undefined || o.price_ngn === "" ? null : Number(o.price_ngn),
          features: Array.isArray(o.features) ? o.features : [],
        })),
    }))
    .filter((s) => s.options.length > 0);
}