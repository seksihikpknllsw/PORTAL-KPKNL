import type { Metadata } from "next";
import { CreateTicketForm } from "@/components/home/CreateTicketForm";

export const metadata: Metadata = { title: "Ajukan Permohonan Layanan - KPKNL Lhokseumawe" };

export default function BuatTiketPage() {
  return (
    <section className="py-space-xl">
      <div className="mx-auto max-w-2xl px-margin-mobile">
        <h1 className="mb-2 text-headline-md font-extrabold tracking-tight md:text-headline-lg">Ajukan Permohonan Layanan</h1>
        <p className="mb-6 text-body-sm text-on-surface-variant">
          Isi formulir berikut. Anda akan menerima nomor tiket untuk memantau status permohonan secara real-time.
        </p>
        <CreateTicketForm />
      </div>
    </section>
  );
}
