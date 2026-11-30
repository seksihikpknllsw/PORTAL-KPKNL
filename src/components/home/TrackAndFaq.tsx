import Link from "next/link";
import { Icon } from "@/components/ui-icon";
import { TrackTicketForm } from "./TrackTicketForm";
import { FAQS, WA_URL } from "@/constants/home";

export function TrackAndFaq() {
  return (
    <section id="lacak-tiket" className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin-desktop">
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 shadow-lg sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary-container px-3 py-1 text-label-sm font-bold text-on-secondary-container">
                <Icon name="task_alt" className="text-base" />TRANSPARANSI LAYANAN
              </div>
              <h3 className="text-headline-md font-extrabold tracking-tight">Lacak Status Tiket / Permohonan Layanan Anda</h3>
              <p className="mt-2 text-body-sm leading-relaxed text-on-surface-variant">
                Masukkan nomor register permohonan lelang, penetapan jadwal, permohonan penilaian BMN, atau kutipan risalah lelang untuk melihat status real-time pemrosesan berkas.
              </p>
              <TrackTicketForm />
              <p className="mt-4 text-body-sm text-on-surface-variant">Belum punya tiket?{" "}<Link href="/buat-tiket" className="font-bold text-primary hover:underline">Ajukan permohonan baru</Link></p>
            </div>
            <div className="mt-8 flex items-center justify-between gap-2 rounded-xl bg-surface-container p-4">
              <div className="flex items-center gap-3">
                <Icon name="support_agent" className="text-2xl text-secondary" />
                <div>
                  <span className="block text-label-md font-bold">Butuh bantuan petugas?</span>
                  <span className="text-label-sm text-on-surface-variant">Layanan konsultasi tatap muka daring</span>
                </div>
              </div>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg bg-secondary px-3 py-1.5 text-label-sm font-bold text-on-secondary shadow transition-colors hover:bg-secondary/90">Hubungi APT</a>
            </div>
          </div>

          <div id="faq" className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6">
              <span className="text-label-sm font-bold uppercase tracking-wider text-primary">Tanya Jawab Umum</span>
              <h3 className="mt-1 text-headline-md font-extrabold tracking-tight">Pertanyaan Seputar Layanan &amp; Lelang DJKN</h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">Panduan ringkas untuk masyarakat pemohon lelang, instansi pemerintah, dan debitur.</p>
            </div>
            <div className="space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                    <span className="font-headline text-base font-bold group-open:text-primary">{f.q}</span>
                    <Icon name="expand_more" className="text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
