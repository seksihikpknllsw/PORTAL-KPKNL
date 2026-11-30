"use server";

import { callSheet, isSheetsConfigured } from "@/lib/sheets";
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
  if (!isSheetsConfigured()) {
    return { status: "error", message: "Layanan pelacakan belum dikonfigurasi. Silakan hubungi petugas APT." };
  }
  try {
    const res = await callSheet<{ found: boolean; ticket?: TicketInfo }>({
      action: "lookup",
      ticketNumber: parsed.data.ticketNumber,
    });
    if (!res.found || !res.ticket) {
      return { status: "not_found", message: "Nomor tiket tidak ditemukan. Periksa kembali tanda terima Anda." };
    }
    return { status: "found", ticket: res.ticket };
  } catch (err) {
    console.error("[trackTicket]", err);
    return { status: "error", message: "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi." };
  }
}
