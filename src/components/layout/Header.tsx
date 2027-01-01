import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui-icon";
import { NAV } from "@/constants/home";

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full bg-surface-container-lowest/90 shadow-[0_1px_8px_rgba(0,95,172,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-margin-mobile lg:px-margin-desktop">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm">
            <Image src="/images/logo-djkn.png" alt="Logo DJKN" width={44} height={44} className="object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm leading-tight tracking-tight text-primary">KPKNL LHOKSEUMAWE</span>
            <span className="text-label-sm uppercase tracking-wider text-on-surface-variant">DJKN Kementerian Keuangan RI</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.target}
              rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
              aria-current={i === 0 ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-label-lg transition-all ${
                i === 0
                  ? "bg-surface-container-high font-bold text-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://lelang.go.id/kpknl/6705205c-f64f-11ed-b3e2-5620a0c2ec5a/home" target="_blank" rel="noopener noreferrer"
            className="hidden items-center justify-center rounded-lg bg-tertiary-fixed-dim px-4 py-2 text-label-lg text-on-tertiary-fixed shadow-sm transition-colors hover:bg-tertiary-fixed sm:inline-flex"
          >
            <Icon name="gavel" className="mr-1.5 text-lg" />Portal Lelang.go.id
          </a>
          {/* <Link href="/login" className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container">
            Masuk / Daftar
          </Link> */}
          <details className="relative lg:hidden">
            <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-primary text-on-primary" aria-label="Menu">
              <Icon name="menu" className="text-[20px]" />
            </summary>
            <div className="absolute right-0 mt-3 w-52 rounded-xl bg-surface-container-lowest p-2 shadow-xl">
              {NAV.map((item) => (
                <Link key={item.label} href={item.href} target={item.target} rel={item.target === "_blank" ? "noopener noreferrer" : undefined} className="block rounded-lg px-3 py-2 text-label-lg text-on-surface hover:bg-surface-container-low">
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
