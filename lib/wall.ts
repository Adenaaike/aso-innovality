import { publicClient } from "@/lib/supabase/public";
import { read, savedWallCount } from "@/lib/backup";

export type WallEntry = { id: string; color: string; label: string | null; created_at: string };

export async function getWall(limit = 600): Promise<WallEntry[]> {
  const sb = publicClient();
  if (!sb) return [];
  return (await read<WallEntry[] | null>(sb.from("idea_wall").select("id, color, label, created_at")
    .eq("published", true).order("created_at", { ascending: false }).limit(limit), (copy) => copy.wall.slice(0, limit))) ?? [];
}

export async function getWallCount(): Promise<number> {
  const sb = publicClient();
  if (!sb) return 0;
  const { count, error } = await sb.from("idea_wall").select("id", { count: "exact", head: true }).eq("published", true);
  return error ? savedWallCount() : count ?? 0;
}