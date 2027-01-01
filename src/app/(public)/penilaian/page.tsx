import { Icon } from "@/components/ui-icon";

const layananUnggulan = [
	{
		title: "Pelayanan Penilaian",
		href: "https://drive.google.com/file/d/1-zOc6tMnXd8vaRuBITmnPTRP4WiFcHSb/view?usp=drive_link",
	},
	{
		title: "Pelayanan Analisis di Bidang Penilaian",
		href: "https://drive.google.com/file/d/1RBN4tfXxlouV44zDbShiBc_F-IEr9LfQ/view?usp=drive_link",
	},
];

export default function PenilaianPage() {
	return (
		<div className="min-h-screen bg-surface text-on-surface">
			<section className="bg-primary-container text-on-primary">
				<div className="mx-auto max-w-7xl px-margin-mobile py-12 lg:px-margin-desktop lg:py-16">
					<p className="mb-3 text-label-md font-semibold uppercase tracking-wider text-secondary-fixed">
						Layanan KPKNL Lhokseumawe
					</p>
					<h1 className="font-headline text-headline-lg font-extrabold sm:text-display-sm">
						Penilaian
					</h1>
					<p className="mt-3 max-w-2xl text-body-lg text-on-primary-container">
						Informasi layanan unggulan dan akses aplikasi di bidang penilaian.
					</p>
				</div>
			</section>

			<div className="mx-auto grid max-w-7xl gap-8 px-margin-mobile py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-margin-desktop lg:py-14">
				<section aria-labelledby="layanan-unggulan-heading">
					<div className="mb-5 flex items-end justify-between gap-4">
						<div>
							<p className="text-label-sm font-semibold uppercase tracking-wider text-primary">Informasi layanan</p>
							<h2 id="layanan-unggulan-heading" className="mt-1 font-headline text-headline-md font-bold text-primary">
								Layanan Unggulan
							</h2>
						</div>
						<span className="hidden text-label-md text-on-surface-variant sm:block">2 dokumen</span>
					</div>

					<div className="divide-y divide-outline-variant overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
						{layananUnggulan.map((item, index) => (
							<a
								key={item.title}
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex items-center gap-4 p-5 transition-colors hover:bg-surface-container-low sm:p-6"
							>
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container font-headline text-title-md font-bold text-on-secondary-container">
									{index + 1}
								</span>
								<span className="min-w-0 flex-1">
									<span className="block font-headline text-title-md font-bold text-on-surface group-hover:text-primary">
										{item.title}
									</span>
									<span className="mt-1 block text-body-sm text-on-surface-variant">Dokumen layanan bidang penilaian</span>
								</span>
								<Icon name="open_in_new" className="shrink-0 text-xl text-primary" />
							</a>
						))}
					</div>
				</section>

				<aside aria-labelledby="aplikasi-sip-heading" className="self-start border-t-4 border-secondary bg-surface-container-low p-5 sm:p-6">
					<p className="text-label-sm font-semibold uppercase tracking-wider text-primary">Aplikasi</p>
					<h2 id="aplikasi-sip-heading" className="mt-1 font-headline text-headline-sm font-bold text-primary">
						Aplikasi SIP
					</h2>
					<ol className="mt-5">
						<li className="flex items-center gap-3 border-b border-outline-variant py-4">
							<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-label-sm font-bold text-on-primary">1</span>
							<span className="text-body-md font-semibold">Registrasi user</span>
						</li>
					</ol>
				</aside>
			</div>
		</div>
	);
}
