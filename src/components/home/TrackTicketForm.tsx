"use client";

import { useActionState } from "react";
import { Icon } from "@/components/ui-icon";
import { trackTicket, type TrackState } from "@/app/actions/track-ticket";

const initial: TrackState = { status: "idle" };

export function TrackTicketForm() {
  const [state, action, pending] = useActionState(trackTicket, initial);

  return (
    <>
      <form action={action} className="mt-6 space-y-3" noValidate>
        <label htmlFor="ticketNumber" className="block text-label-md font-semibold">Nomor Tiket / Registrasi Agenda</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="ticketNumber" name="ticketNumber" type="text" required maxLength={40}
            autoComplete="off" placeholder="Contoh: KPKNL-LHK-2025-0891"
            aria-invalid={state.status === "error"}
            className="flex-1 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-body-sm outline-none transition focus:border-primary-container focus:bg-surface-container-lowest focus:ring-4 focus:ring-primary-container/15"
          />
          <button type="submit" disabled={pending} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-secondary px-5 py-3 text-label-lg font-bold text-on-secondary shadow transition-colors hover:bg-secondary/90 disabled:opacity-60">
            <Icon name={pending ? "progress_activity" : "search"} className={`text-xl ${pending ? "animate-spin" : ""}`} />
            {pending ? "Mencari..." : "Cari Status"}
          </button>
        </div>
        <p className="text-label-sm text-on-surface-variant">Nomor registrasi tercantum pada tanda terima berkas loket APT atau notifikasi email.</p>
      </form>

      <div aria-live="polite">
        {(state.status === "error" || state.status === "not_found") && (
          <p role="alert" className="mt-4 rounded-lg bg-error-container p-3 text-body-sm text-on-error-container">{state.message}</p>
        )}
        {state.status === "found" && (
          <div className="mt-6 rounded-xl bg-surface-container-low p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-secondary" />
                <span className="text-label-sm font-bold text-primary">{state.ticket.ticket_number}</span>
              </div>
              <span className="rounded bg-secondary-container px-2.5 py-0.5 text-label-sm font-semibold text-on-secondary-container">{state.ticket.status}</span>
            </div>
            <div className="mt-3 space-y-1.5 text-body-sm">
              <p className="font-semibold">Layanan: {state.ticket.service_name}</p>
              {state.ticket.position_note && <p className="text-xs text-on-surface-variant">Posisi: {state.ticket.position_note}</p>}
              <p className="text-xs text-on-surface-variant">Diperbarui: {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(state.ticket.updated_at))} WIB</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
