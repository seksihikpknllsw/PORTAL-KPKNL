"use server";

import { callSheet, isSheetsConfigured } from "@/lib/sheets";
import { createTicketSchema } from "@/lib/validations/ticket";

export type CreateState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "created"; ticketNumber: string };

export async function createTicket(_prev: CreateState, formData: FormData): Promise<CreateState> {
  const parsed = createTicketSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    // Bot mengisi honeypot -> pura-pura berhasil tanpa menulis ke sheet.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      return { status: "created", ticketNumber: "KPKNL-LHK-0000-0000" };
    }
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Input tidak valid." };
  }
  if (!isSheetsConfigured()) {
    return { status: "error", message: "Layanan pengajuan belum dikonfigurasi. Silakan hubungi petugas APT." };
  }
  const { name, email, phone, service, description } = parsed.data;
  try {
    const res = await callSheet<{ ticket_number: string }>({
      action: "create",
      data: { name, email, phone, service_name: service, description },
    });
    return { status: "created", ticketNumber: res.ticket_number };
  } catch (err) {
    console.error("[createTicket]", err);
    return { status: "error", message: "Gagal menyimpan permohonan. Silakan coba lagi." };
  }
}
