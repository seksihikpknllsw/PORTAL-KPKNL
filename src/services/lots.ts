import { FALLBACK_LOTS } from "@/constants/home";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { Lot } from "@/types";

export async function getPublishedLots(limit = 3): Promise<Lot[]> {
  if (!isSupabaseConfigured()) return FALLBACK_LOTS;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("lots")
      .select("id, lot_number, title, description, location, image_url, status, limit_value, deposit, deadline")
      .eq("is_published", true)
      .gte("deadline", new Date().toISOString())
      .order("deadline", { ascending: true })
      .limit(limit);
    if (error) throw error;
    return data && data.length > 0 ? (data as Lot[]) : FALLBACK_LOTS;
  } catch (err) {
    console.error("[getPublishedLots]", err);
    return FALLBACK_LOTS;
  }
}
