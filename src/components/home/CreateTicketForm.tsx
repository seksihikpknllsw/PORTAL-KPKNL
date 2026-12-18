"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Icon } from "@/components/ui-icon";
import { createTicket, type CreateState } from "@/app/actions/create-ticket";
import { SERVICE_OPTIONS } from "@/lib/validations/ticket";

const initial: CreateState = { status: "idle" };
const input =
  "w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-body-sm outline-none transition focus:border-primary-container focus:bg-surface-container-lowest focus:ring-4 focus:ring-primary-container/15";

export function CreateTicketForm() {
  const [state, action, pending] = useActionState(createTicket, initial);

  if (state.status === "created") {
    return (
      <div className="rounded-2xl bg-surface-container-lowest p-8 text-center shadow-lg" aria-live="polite">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
          <Icon name="task_alt" className="text-3xl" />
        </div>
        <h2 className="text-headline-md font-extrabold">Permohonan Berhasil Diajukan</h2>
        <p className="mt-2 text-body-sm text-on-surface-variant">Simpan nomor tiket Anda untuk melacak status permohonan:</p>
        <p className="tnum my-4 select-all rounded-xl bg-surface-container p-4 font-headline text-headline-sm font-extrabold text-primary">{state.ticketNumber}</p>
        <Link href="/#lacak-tiket" className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-label-lg font-bold text-on-secondary shadow hover:bg-secondary/90">
          <Icon name="search" className="text-xl" />Lacak Tiket Ini
        </Link>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-4 rounded-2xl bg-surface-container-lowest p-6 shadow-lg sm:p-8">
      {/* Honeypot: disembunyikan dari manusia */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div>
        <label htmlFor="name" className="mb-1 block text-label-md">Nama Lengkap</label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" className={input} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-label-md">Email</label>
          <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className={input} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-label-md">Nomor HP / WhatsApp</label>
          <input id="phone" name="phone" type="tel" required placeholder="08123456789" autoComplete="tel" className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="service" className="mb-1 block text-label-md">Jenis Layanan</label>
        <select id="service" name="service" required defaultValue="" className={input}>
          <option value="" disabled>Pilih layanan...</option>
          {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="description" className="mb-1 block text-label-md">Uraian Permohonan</label>
        <textarea id="description" name="description" required rows={4} maxLength={1000} className={input} />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg bg-error-container p-3 text-body-sm text-on-error-container">{state.message}</p>
      )}

      <button type="submit" disabled={pending} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-label-lg font-bold text-on-primary shadow transition-colors hover:bg-primary-container disabled:opacity-60">
        <Icon name={pending ? "progress_activity" : "send"} className={`text-xl ${pending ? "animate-spin" : ""}`} />
        {pending ? "Mengirim..." : "Ajukan Permohonan"}
      </button>
    </form>
  );
}
