import Image from "next/image";
import { Icon } from "@/components/ui-icon";
import { Countdown } from "./Countdown";
import { HERO_IMAGE, STATS } from "@/constants/home";
import { rupiah } from "@/lib/format";
import type { Lot } from "@/types";

const pills = [
  ["verified_user", "text-tertiary-fixed-dim", "Validasi Berita Acara Resmi"],
  ["lock", "text-secondary-fixed", "Virtual Account Kas Negara"],
  ["speed", "text-primary-fixed-dim", "Pelayanan Terpadu Satu Pintu"],
] as const;

export function Hero({ lot }: { lot?: Lot }) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-primary via-primary-container to-primary py-space-xl text-on-primary shadow-xl">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-tertiary-fixed-dim/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-primary-fixed-dim/25 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-margin-mobile lg:px-margin-desktop">
        {/* <div className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-12"> */}
        <div className="items-center gap-gutter lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-surface-container-lowest/15 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary-fixed-dim" />
              <span className="text-label-sm uppercase tracking-wider text-tertiary-fixed">
                Direktorat Jenderal Kekayaan Negara - Kementerian Keuangan RI
              </span>
            </div>
            {/* <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-surface md:text-headline-xl">
              Portal Layanan &amp; Lelang Resmi KPKNL Lhokseumawe
            </h1> */}
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-surface md:text-headline-xl">
              PASEE LAYAN
            </h1>
            <h4 className="text-[24px] font-extrabold leading-tight tracking-tight text-surface md:text-headline-xl">
              Portal Akses, Sistem Edukasi &amp; Layanan
            </h4>
            <p className="max-w-2xl text-body-lg leading-relaxed text-on-primary-container">
              Memberikan kepastian hukum, transparansi, dan akuntabilitas dalam lelang negara, pengelolaan aset, penilaian, dan pengurusan piutang negara di wilayah Aceh.
            </p>

              


            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="https://lelang.go.id/kpknl/6705205c-f64f-11ed-b3e2-5620a0c2ec5a/home" className="inline-flex items-center justify-center gap-2 rounded-lg bg-tertiary-fixed-dim px-6 py-3.5 text-label-lg font-bold text-on-tertiary-fixed shadow-md transition-all hover:scale-[1.02] hover:bg-tertiary-fixed">
                <Icon name="gavel" className="text-xl" />Jelajahi Jadwal Lelang
              </a>
              {/* <a href="#lacak-tiket" className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface-container-lowest/10 px-6 py-3.5 text-label-lg text-surface shadow-sm backdrop-blur-sm transition-all hover:bg-surface-container-lowest/20">
                <Icon name="travel_explore" className="text-xl" />Lacak Tiket Layanan
              </a> */}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {pills.map(([icon, color, text]) => (
                <div key={text} className="flex items-center gap-1.5 rounded-md bg-surface-container-lowest/10 px-3 py-1 text-label-sm text-surface/90">
                  <Icon name={icon} className={`text-sm ${color}`} />{text}
                </div>
              ))}
            </div>
          </div>

{/* Section Hero */}
          {/* <div className="relative mt-6 lg:col-span-5 lg:mt-0">
            <div className="relative h-[360px] overflow-hidden rounded-2xl bg-surface-container-lowest/10 shadow-2xl">
              <Image src={HERO_IMAGE} alt="Suasana sidang lelang online DJKN KPKNL Lhokseumawe" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg bg-surface-container-lowest/90 px-3 py-1.5 shadow-md backdrop-blur-md">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-secondary" />
                <span className="text-label-sm font-bold text-on-surface">e-Auction DJKN Aktif</span>
              </div>
              {lot && (
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-surface-container-lowest/95 p-4 text-on-surface shadow-xl backdrop-blur-md">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-label-sm font-bold uppercase text-primary">Lelang DJKN Aceh Live</span>
                    <span className="rounded bg-tertiary-fixed px-2 py-0.5 text-label-sm font-bold text-on-tertiary-fixed">
                      {lot.status === "open" ? "Open Bidding" : "Closed Bidding"}
                    </span>
                  </div>
                  <p className="truncate font-headline text-headline-sm font-bold">{lot.title}</p>
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-surface-container-low p-2">
                    <div>
                      <span className="block text-label-sm text-on-surface-variant">Nilai Limit</span>
                      <span className="font-headline text-headline-sm font-extrabold text-primary">{rupiah(lot.limit_value)}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-label-sm text-on-surface-variant">Batas Penawaran</span>
                      <span className="text-label-lg font-bold text-error"><Countdown deadline={lot.deadline} /></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div> */}
        </div>


{/* Statistik */}
        {/* <div className="mt-space-xl grid grid-cols-2 gap-4 rounded-2xl bg-surface-container-lowest/15 p-5 shadow-lg backdrop-blur-lg md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col p-3">
              <span className={`font-headline text-headline-lg font-extrabold ${s.color}`}>{s.value}</span>
              <span className="text-label-md font-medium text-surface/90">{s.label}</span>
              <span className="text-label-sm text-on-primary-container">{s.sub}</span>
            </div>
          ))}
        </div> */}

      </div>
    </section>
  );
}
