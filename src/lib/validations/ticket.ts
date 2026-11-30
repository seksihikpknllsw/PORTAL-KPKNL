import { z } from "zod";

export const ticketSchema = z.object({
  ticketNumber: z
    .string()
    .trim()
    .min(6, "Nomor tiket minimal 6 karakter.")
    .max(40, "Nomor tiket terlalu panjang.")
    .regex(/^[A-Za-z0-9-]+$/, "Gunakan huruf, angka, dan tanda hubung saja."),
});
