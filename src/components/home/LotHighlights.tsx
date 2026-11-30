import Image from "next/image";
import { Icon } from "@/components/ui-icon";
import { formatDeadline, rupiah } from "@/lib/format";
import type { Lot } from "@/types";

export function LotHighlights({ lots }: { lots: Lot[] }) {
  return (
    <section id="highlight-lelang" className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin-desktop">
        <div className="mb-space-lg flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-surface-container-highest px-3 py-1 text-label-sm font-bold uppercase text-primary">
              <Icon name="local_fire_department" className="text-base" />Jadwal e-Auction KPKNL Lhokseumawe
            </div>
            <h2 className="text-headline-md font-extrabold tracking-tight md:text-headline-lg">Highlight Lot Lelang Terkini</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Penawaran resmi terbuka melalui aplikasi lelang.go.id dengan Virtual Account Bank Negara terdaftar.
            </p>
          </div>
          <a href="https://lelang.go.id" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 self-start rounded-lg bg-surface-container-lowest px-4 py-2 text-label-lg text-primary shadow-sm transition-colors hover:bg-surface-container">
            Lihat Semua Lot (lelang.go.id)<Icon name="open_in_new" className="text-base" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {lots.map((lot) => {
            const open = lot.status === "open";
            return (
              <article key={lot.id} className="flex flex-col overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md transition-shadow hover:shadow-xl">
                <div className="relative h-52 w-full overflow-hidden bg-surface-container">
                  <Image src={lot.image_url} alt={lot.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute left-3 top-3 rounded-md bg-surface-container-lowest/90 px-2.5 py-1 text-label-sm font-bold shadow-sm backdrop-blur-sm">{lot.lot_number}</div>
                  <div className={`absolute right-3 top-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-label-sm font-bold shadow-sm ${open ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-surface-container-highest text-primary"}`}>
                    {open ? <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" /> : <Icon name="lock" className="text-xs" />}
                    {open ? "Open Bidding" : "Closed Bidding"}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-label-sm text-on-surface-variant">
                      <Icon name="location_on" className="text-base text-primary" />{lot.location}
                    </div>
                    <h3 className="line-clamp-2 font-headline text-headline-sm font-bold">{lot.title}</h3>
                    <p className="mt-1 line-clamp-2 text-body-sm text-on-surface-variant">{lot.description}</p>
                  </div>
                  <div className="space-y-2 rounded-xl bg-surface-container p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-label-sm text-on-surface-variant">Nilai Limit</span>
                      <span className="tnum font-headline text-headline-sm font-bold text-primary">{rupiah(lot.limit_value)}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-label-sm text-on-surface-variant">Uang Jaminan</span>
                      <span className="tnum text-label-lg">{rupiah(lot.deposit)}</span>
                    </div>
                    <div className={`flex items-center justify-between pt-1 ${open ? "text-error" : "text-on-surface-variant"}`}>
                      <span className="text-label-sm">Batas Akhir Penawaran</span>
                      <span className="flex items-center gap-1 text-label-sm font-bold">
                        <Icon name={open ? "timer" : "schedule"} className="text-xs" />{formatDeadline(lot.deadline)}
                      </span>
                    </div>
                  </div>
                  <a href="https://lelang.go.id" target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tertiary-fixed-dim py-3 text-label-lg font-bold text-on-tertiary-fixed shadow transition-colors hover:bg-tertiary-fixed">
                    <Icon name="gavel" className="text-lg" />Ikuti Lelang via lelang.go.id
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-surface-container-highest p-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary"><Icon name="security" className="text-xl" /></div>
            <div>
              <h4 className="font-headline text-base font-bold text-primary">Keamanan Transaksi Terjamin DJKN</h4>
              <p className="text-body-sm text-on-surface-variant">Semua uang jaminan lelang disetor ke Rekening Virtual Account Kas Negara atas nama KPKNL Lhokseumawe.</p>
            </div>
          </div>
          <a href="https://lelang.go.id" target="_blank" rel="noopener noreferrer" className="shrink-0 text-label-lg font-bold text-primary hover:underline">Pelajari Prosedur Lelang →</a>
        </div>
      </div>
    </section>
  );
}
