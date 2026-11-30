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
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-on-secondary transition-transform group-hover:scale-110"><Icon name="chat" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">WhatsApp Resmi</span>
              <p className="mt-1 font-headline text-headline-sm font-bold text-surface">+62 852-5996-7220</p>
              <p className="mt-1 font-headline text-headline-sm font-bold text-surface">+62 821-6481-4600</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Konsultasi cepat via Chatbot &amp; Petugas APT</p>
            </div>
            <span className="mt-4 text-label-sm font-bold text-secondary-fixed">Buka Chat WhatsApp →</span>
          </a>
          <a href="https://instagram.com/kpknl_lhokseumawe" target="_blank" rel="noopener noreferrer" className={`${cardBase} group transition-all hover:bg-surface-container-lowest/20`}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary-container text-tertiary-fixed transition-transform group-hover:scale-110"><Icon name="photo_camera" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Instagram Resmi</span>
              <p className="mt-1 font-headline text-headline-sm font-bold text-surface">@kpknl_lhokseumawe</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Katalog foto aset &amp; pengumuman agenda lelang</p>
            </div>
            <span className="mt-4 text-label-sm font-bold text-tertiary-fixed">Kunjungi Profil IG →</span>
          </a>
          <div className={cardBase}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest/20 text-surface"><Icon name="call" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Telepon Kantor</span>
              <p className="mt-1 font-headline text-headline-sm font-bold text-surface">(0645) 6316000</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Call Center Kemenkeu: 134 (Senin - Jumat 08.00 - 16.00 WIB)</p>
            </div>
            <span className="mt-4 text-label-sm text-on-primary-container">Layanan Pengaduan &amp; Informasi</span>
          </div>
          <div className={cardBase}>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest/20 text-surface"><Icon name="location_on" className="text-2xl" /></div>
              <span className="text-label-sm font-semibold uppercase text-tertiary-fixed">Alamat Kantor</span>
              <p className="mt-1 font-bold text-surface">Jl. Teuku Hamzah Bendahara, Mon Geudong, Depan Ex-Kantor Bupati Aceh Utara</p>
              <p className="mt-1 text-body-sm text-on-primary-container">Simpang Empat, Banda Sakti, Kota Lhokseumawe, Aceh (24351)</p>
            </div>
            <a href="https://maps.google.com/?q=KPKNL+Lhokseumawe" target="_blank" rel="noopener noreferrer" className="mt-4 text-label-sm font-bold text-tertiary-fixed-dim hover:underline">Buka Petunjuk Arah →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
