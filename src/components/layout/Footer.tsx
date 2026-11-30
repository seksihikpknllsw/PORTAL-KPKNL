import Link from "next/link";
import { Icon } from "@/components/ui-icon";

const quick = [
  ["Beranda Utama", "/"], ["Katalog Layanan Publik", "#layanan"],
  ["Cek Progres Permohonan", "#lacak-tiket"], ["Tanya Jawab (FAQ)", "#faq"],
] as const;

const contacts = [
  ["call", "text-primary", "(0645) 631600 / Call Center"],
  ["chat", "text-secondary", "WhatsApp: +62 852-5996-7220"],
  ["photo_camera", "text-tertiary", "Instagram: @kpknl_lhokseumawe"],
  ["location_on", "text-primary", "Jl. Teuku Hamzah Bendahara, Lhokseumawe, Aceh"],
] as const;

export function Footer() {
  return (
    <footer className="w-full bg-surface-container-low pb-12 pt-16">
      <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-gutter px-margin-mobile md:grid-cols-2 lg:grid-cols-4 lg:px-margin-desktop">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-container text-on-primary">
              <Icon name="account_balance" className="text-base" />
            </div>
            <span className="font-headline text-headline-sm text-primary">KPKNL Lhokseumawe</span>
          </div>
          <p className="text-body-sm leading-relaxed text-on-surface-variant">
            Kantor Pelayanan Kekayaan Negara dan Lelang Lhokseumawe. Pengelolaan BMN, Pelayanan Lelang, Penilaian, dan Pengurusan Piutang Negara yang amanah dan transparan.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-3 py-1.5 text-label-sm text-on-secondary-container">
            <Icon name="verified" className="text-base" />Zona Integritas WBK / WBBM
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="mb-2 font-headline text-headline-sm">Tautan Cepat</h3>
          <ul className="space-y-2 text-body-sm text-on-surface-variant">
            {quick.map(([l, h]) => (
              <li key={l}><Link href={h} className="transition-colors hover:text-primary">{l}</Link></li>
            ))}
            <li><a href="https://lelang.go.id" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">E-Auction Indonesia</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="mb-2 font-headline text-headline-sm">Kontak Resmi</h3>
          <ul className="space-y-2.5 text-body-sm text-on-surface-variant">
            {contacts.map(([icon, color, text]) => (
              <li key={text} className="flex items-start gap-2">
                <Icon name={icon} className={`mt-0.5 text-lg ${color}`} /><span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="mb-2 font-headline text-headline-sm">Maklumat Pelayanan</h3>
          <div className="space-y-2 rounded-xl bg-surface-container-lowest p-4 shadow-[0_2px_6px_rgba(0,95,172,0.04)]">
            <p className="text-body-sm leading-snug">&ldquo;Memberikan pelayanan kekayaan negara dan lelang secara profesional, transparan, dan bebas dari gratifikasi.&rdquo;</p>
            <span className="block text-label-sm font-bold text-primary">#KPKNLHebat #KemenkeuTerpercaya</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-surface-container-highest px-margin-mobile pt-8 text-body-sm text-on-surface-variant sm:flex-row lg:px-margin-desktop">
        <p>© {new Date().getFullYear()} KPKNL Lhokseumawe - DJKN Kementerian Keuangan RI. Hak Cipta Dilindungi Undang-Undang.</p>
        <div className="flex items-center gap-6 text-label-md">
          <Link href="/privasi" className="hover:text-primary">Privasi</Link>
          <Link href="/syarat-ketentuan" className="hover:text-primary">Syarat &amp; Ketentuan</Link>
          <Link href="/sitemap.xml" className="hover:text-primary">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
