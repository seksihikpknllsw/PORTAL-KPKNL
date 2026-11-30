"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { ticketSchema } from "@/lib/validations/ticket";
import type { TicketInfo } from "@/types";

export type TrackState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "not_found"; message: string }
  | { status: "found"; ticket: TicketInfo };

export async function trackTicket(_prev: TrackState, formData: FormData): Promise<TrackState> {
  const parsed = ticketSchema.safeParse({ ticketNumber: formData.get("ticketNumber") });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Input tidak valid." };
  }
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Layanan pelacakan belum dikonfigurasi. Silakan hubungi petugas APT." };
  }
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("track_ticket", { p_number: parsed.data.ticketNumber });
    if (error) throw error;
    const ticket = (data as TicketInfo[] | null)?.[0];
    if (!ticket) {
      return { status: "not_found", message: "Nomor tiket tidak ditemukan. Periksa kembali tanda terima Anda." };
    }
    return { status: "found", ticket };
  } catch (err) {
    console.error("[trackTicket]", err);
    return { status: "error", message: "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi." };
  }
}
