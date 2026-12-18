import Link from "next/link";
import { Icon } from "@/components/ui-icon";

const quick = [
  ["Beranda Utama", "/"], ["Katalog Layanan Publik", "#layanan"],
  ["Cek Progres Permohonan", "#lacak-tiket"], ["Tanya Jawab (FAQ)", "#faq"],
] as const;

const contacts = [
  ["call", "text-primary", "(0645) 631600 / Call Center"],
  ["whatsapp", "text-secondary", "WhatsApp: +62 852-5996-7220"],
  ["instagram", "text-tertiary", "Instagram: @kpknl_lhokseumawe"],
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
                {icon === "whatsapp" ? (
                  <svg viewBox="0 0 24 24" className={`mt-0.5 h-5 w-5 shrink-0 fill-current ${color}`} aria-hidden="true">
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.45 15.06L2.27 22l5.1-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.05a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.03.77.8-2.95-.2-.31A8.14 8.14 0 1 1 12.04 20.05Zm4.47-6.1c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                  </svg>
                ) : icon === "instagram" ? (
                  <svg viewBox="0 0 24 24" className={`mt-0.5 h-5 w-5 shrink-0 fill-none stroke-current ${color}`} aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                ) : (
                  <Icon name={icon} className={`mt-0.5 text-lg ${color}`} />
                )}
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="mb-2 font-headline text-headline-sm">Maklumat Pelayanan</h3>
          <div className="space-y-2 rounded-xl bg-surface-container-lowest p-4 shadow-[0_2px_6px_rgba(0,95,172,0.04)]">
            <p className="text-body-sm leading-snug">&ldquo;Memberikan pelayanan kekayaan negara dan lelang secara profesional, transparan, dan bebas dari gratifikasi.&rdquo;</p>
            <span className="block text-label-sm font-bold text-primary">#KPKNLHebat #KemenkeuTepercaya</span>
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
