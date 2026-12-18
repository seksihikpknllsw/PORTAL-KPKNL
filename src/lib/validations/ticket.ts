import { z } from "zod";

export const ticketSchema = z.object({
  ticketNumber: z
    .string()
    .trim()
    .min(6, "Nomor tiket minimal 6 karakter.")
    .max(40, "Nomor tiket terlalu panjang.")
    .regex(/^[A-Za-z0-9-]+$/, "Gunakan huruf, angka, dan tanda hubung saja."),
});

export const SERVICE_OPTIONS = [
  "Lelang",
  "Penilaian",
  "Pengelolaan Kekayaan Negara (BMN)",
  "Piutang Negara",
  "Kutipan Risalah Lelang",
  "Konsultasi / Lainnya",
] as const;

export const createTicketSchema = z.object({
  name: z.string().trim().min(3, "Nama minimal 3 karakter.").max(100, "Nama terlalu panjang."),
  email: z.string().trim().email("Format email tidak valid.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[0-9]{8,12}$/, "Nomor HP tidak valid (contoh: 08123456789)."),
  service: z.enum(SERVICE_OPTIONS, { errorMap: () => ({ message: "Pilih jenis layanan." }) }),
  description: z
    .string()
    .trim()
    .min(10, "Uraian minimal 10 karakter.")
    .max(1000, "Uraian maksimal 1000 karakter."),
  website: z.string().max(0).optional(), // honeypot anti-bot
});
