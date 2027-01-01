import { Icon } from "@/components/ui-icon";

const layananUnggulan = [
	{
		title: "Penetapan Jadwal Lelang yang Permohonannya Disampaikan Melalui Aplikasi Lelang",
		href: "https://drive.google.com/file/d/11-0ygxE0loqyTL18ss2gD1gX2FPFF8w3/view?usp=drive_link",
	},
	{
		title: "Pelaksanaan Lelang",
		href: "https://drive.google.com/file/d/17NauZnKHhip3T6alh5FCjwkZGJ2BZagz/view?usp=drive_link",
	},
	{
		title: "Pengembalian Uang Jaminan Penawaran Lelang (UJPL)",
		href: "https://drive.google.com/file/d/1JV4ACQcxzBPmBFvOFl01wL_mkFGYENYn/view?usp=drive_link",
	},
	{
		title: "Pelayanan Pemberian Kutipan Risalah Lelang",
		href: "https://drive.google.com/file/d/1NsBpLxeoaVCywSPMMyNippvO-7EbDk9O/view?usp=drive_link",
	},
	{
		title: "Penyetoran Hasil Bersih Lelang Kepada Penjual/Kas Negara Melalui Bendahara Penerimaan",
		href: "https://drive.google.com/file/d/1pgHmJwntOhy6u-MlOlOYEqCedoldmglQ/view?usp=drive_link",
	},
	{
		title: "Penerbitan Salinan Risalah Lelang",
		href: "https://drive.google.com/file/d/1LkyYZ72VGiW1EOyPHfh7_g3ef0ZCTAmZ/view?usp=drive_link",
	},
];

export default function LelangPage() {
	return (
		<div className="min-h-screen bg-surface text-on-surface">
			<section className="bg-primary-container text-on-primary">
				<div className="mx-auto max-w-7xl px-margin-mobile py-12 lg:px-margin-desktop lg:py-16">
					<p className="mb-3 text-label-md font-semibold uppercase tracking-wider text-secondary-fixed">
						Layanan KPKNL Lhokseumawe
					</p>
					<h1 className="font-headline text-headline-lg font-extrabold sm:text-display-sm">
						Lelang
					</h1>
					<p className="mt-3 max-w-2xl text-body-lg text-on-primary-container">
						Informasi layanan unggulan penyelenggaraan lelang.
					</p>
				</div>
			</section>

			<div className="mx-auto max-w-7xl px-margin-mobile py-10 lg:px-margin-desktop lg:py-14">
				<section aria-labelledby="layanan-unggulan-heading">
					<div className="mb-5 flex items-end justify-between gap-4">
						<div>
							<p className="text-label-sm font-semibold uppercase tracking-wider text-primary">Informasi layanan</p>
							<h2 id="layanan-unggulan-heading" className="mt-1 font-headline text-headline-md font-bold text-primary">
								Layanan Unggulan
							</h2>
						</div>
						<span className="hidden text-label-md text-on-surface-variant sm:block">6 dokumen</span>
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
									<span className="mt-1 block text-body-sm text-on-surface-variant">Dokumen layanan bidang lelang</span>
								</span>
								<Icon name="open_in_new" className="shrink-0 text-xl text-primary" />
							</a>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
