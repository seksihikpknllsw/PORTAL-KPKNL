import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui-icon";
import { SERVICES } from "@/constants/home";

export function Services() {
  return (
    <section id="layanan" className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin-desktop">
        <div className="mx-auto mb-space-lg flex max-w-3xl flex-col items-center text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1 text-label-sm font-bold uppercase tracking-wider text-primary">
            <Icon name="domain" className="text-base" />Layanan Utama Kami
          </div>
          <h2 className="text-headline-md font-extrabold tracking-tight text-on-surface md:text-headline-lg">
            Solusi Pengelolaan Kekayaan &amp; Lelang Negara Tepercaya
          </h2>
          <p className="mt-2 leading-relaxed text-on-surface-variant">
            KPKNL Lhokseumawe menyelenggarakan empat pilar mandat DJKN untuk satuan kerja kementerian/lembaga, perbankan, dan masyarakat umum di 10 Kabupaten/Kota di Aceh.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const gold = s.accent === "gold";
            return (
              <div key={s.title} className="group relative flex -translate-y-0 flex-col justify-between overflow-hidden rounded-2xl bg-surface-container-lowest p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className={`absolute inset-x-0 top-0 h-1.5 ${gold ? "bg-tertiary-fixed-dim" : "bg-primary"}`} />
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-surface-container transition-colors ${gold ? "text-tertiary group-hover:bg-tertiary-fixed-dim group-hover:text-on-tertiary-fixed" : "text-primary group-hover:bg-primary group-hover:text-on-primary"}`}>
                      {"iconImage" in s && s.iconImage ? (
                        <Image src={s.iconImage} alt="" width={40} height={40} />
                      ) : (
                        <Icon name={s.icon} className="text-3xl" />
                      )}
                    </div>
                    <span className={`rounded-full bg-surface-container-high px-2.5 py-0.5 text-label-sm font-semibold ${gold ? "text-tertiary" : "text-primary"}`}>{s.badge}</span>
                  </div>
                  <h3 className="mb-2 font-headline text-headline-sm font-bold text-on-surface">{s.title}</h3>
                  <p className="text-body-sm leading-relaxed text-on-surface-variant">{s.text}</p>
                </div>
                <div className="mt-6 flex justify-end pt-6">
                  <Link href={s.href} className="inline-flex items-center gap-1 text-label-lg font-bold text-primary group-hover:text-primary-container">
                    Detail<Icon name="arrow_forward" className="text-lg transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
