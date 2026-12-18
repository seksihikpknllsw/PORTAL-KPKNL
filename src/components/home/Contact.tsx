import { Icon } from "@/components/ui-icon";
import { WA_URL } from "@/constants/home";

const cardBase = "flex flex-col justify-between rounded-2xl bg-surface-container-lowest/10 p-5 shadow-sm backdrop-blur-md";

export function Contact() {
  return (
    <section id="kontak" className="relative w-full overflow-hidden bg-primary-container py-space-xl text-on-primary">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin-desktop">
        <div className="mb-space-lg flex flex-col items-center gap-5 rounded-2xl bg-surface-container-lowest p-5 text-on-surface shadow-xl md:flex-row">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-error-container text-on-error-container"><Icon name="warning" className="text-3xl" /></div>
          <div className="flex-1">
            <h4 className="font-headline text-headline-sm font-extrabold text-error">Waspada Penipuan Mengatasnamakan Lelang KPKNL / DJKN!</h4>
            <p className="mt-1 text-body-sm leading-snug text-on-surface-variant">
              KPKNL Lhokseumawe tidak pernah meminta transfer ke rekening pribadi atas nama pejabat/pegawai, tidak melayani lelang melalui grup media sosial tertutup, dan tidak menjanjikan kemenangan lelang.{" "}
              <strong>Semua pembayaran wajib melalui Virtual Account resmi Kas Negara di portal lelang.go.id.</strong>
            </p>
          </div>
          <a href="tel:134" className="shrink-0 rounded-xl bg-primary px-5 py-2.5 text-label-lg font-bold text-on-primary shadow transition-colors hover:bg-primary/90">Lapor Call Center 134</a>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`${cardBase} group transition-all hover:bg-surface-container-lowest/20`}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-on-secondary transition-transform group-hover:scale-110">
                {/* <Icon name="chat" className="text-2xl" /> */}
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.45 15.06L2.27 22l5.1-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.05a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.03.77.8-2.95-.2-.31A8.14 8.14 0 1 1 12.04 20.05Zm4.47-6.1c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                </svg>
                </div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">WhatsApp Resmi</span>
              <p className="mt-1 font-headline text-headline-xs font-bold text-surface">+62 852-5996-7220</p>
              {/* <p className="mt-1 font-headline text-headline-xs font-bold text-surface">+62 821-6481-4600</p> */}
              <p className="mt-1 text-body-sm text-on-primary-container">Konsultasi cepat via Chatbot &amp; Petugas APT</p>
            </div>
            <span className="mt-4 text-label-sm font-bold text-secondary-fixed">Buka Chat WhatsApp →</span>
          </a>
          <a href="https://instagram.com/kpknl_lhokseumawe" target="_blank" rel="noopener noreferrer" className={`${cardBase} group transition-all hover:bg-surface-container-lowest/20`}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary-container text-tertiary-fixed transition-transform group-hover:scale-110">
                {/* <Icon name="photo_camera" className="text-2xl" /> */}
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
                </div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Instagram Resmi</span>
              <p className="mt-1 font-headline text-headline-xs font-bold text-surface">@kpknl_lhokseumawe</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Katalog foto aset &amp; pengumuman agenda lelang</p>
            </div>
            <span className="mt-4 text-label-sm font-bold text-tertiary-fixed">Kunjungi Profil IG →</span>
          </a>
          <div className={cardBase}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest/20 text-surface"><Icon name="call" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Kontak Kantor &amp; Pusat</span>
              <p className="mt-1 font-headline text-headline-xs font-bold text-surface">(0645) 631600</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Call Center Kemenkeu: 134 (Senin - Jumat 08.00 - 16.00 WIB)</p>
            </div>
            <span className="mt-4 text-label-sm text-on-primary-container">Layanan Pengaduan &amp; Informasi</span>
          </div>
          <div className={cardBase}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest/20 text-surface"><Icon name="location_on" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Alamat Kantor</span>
              <p className="mt-1 font-headline text-headline-xs font-bold text-surface">Jl. Teuku Hamzah Bendahara No. 1</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Simpang Empat, Banda Sakti, Kota Lhokseumawe, Aceh (24351)</p>
            </div>
            <a href="https://maps.google.com/?q=KPKNL+Lhokseumawe" target="_blank" rel="noopener noreferrer" className="mt-4 text-label-sm font-bold text-tertiary-fixed-dim hover:underline">Buka Petunjuk Arah →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
