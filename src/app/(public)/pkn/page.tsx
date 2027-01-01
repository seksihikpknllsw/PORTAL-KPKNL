"use client";

import { useState } from "react";

const layananUnggulan = [
  {
    label: "Persetujuan atau Penolakan Penetapan Status Penggunaan Barang Milik Negara (BMN)",
    href: "https://drive.google.com/file/d/1W7raj1ABnkXbliQHPkzjSkxmgFdU8gWY/view?usp=drive_link",
  },
  {
    label: "Persetujuan atau Penolakan Penjualan BMN selain Tanah dan/atau Bangunan",
    href: "https://drive.google.com/file/d/1CS990tNCRlCeK-v7hjm_GZs8uu_34iCY/view?usp=drive_link"
  },
  {
    label: "Persetujuan atau Penolakan Permohonan Sewa Barang Milik Negara (BMN)",
    href: "https://drive.google.com/file/d/1Gt9jASrKV6M3UM4CX1qYNIS_shhbMBkI/view?usp=drive_link",
  },
  { label: "Barang Rampasan Negara" },
];

const aplikasiSiman = ["Registrasi user", "Informasi", "Masuk aplikasi"];

const persyaratan = [
  "Surat Permohonan",
  "Fotokopi/scan identitas pemohon",
  "Surat keputusan atau dokumen pengelolaan BMN",
  "Rencana atau dokumen pendukung permohonan",
  "Dokumen penilaian atau perhitungan yang diperlukan",
  "Dokumen pendukung lain sesuai jenis layanan",
];

export default function PknPage() {
  const [activeTab, setActiveTab] = useState<"syarat" | "alur">("syarat");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Kantor Pelayanan Kekayaan Negara dan Lelang
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Pelayanan PKN</h1>
          <p className="mt-3 max-w-2xl text-blue-100">
            Informasi layanan unggulan, aplikasi SIMAN, persyaratan, dan alur permohonan.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 border-l-4 border-amber-400 pl-3 font-bold text-blue-950">
              Layanan Unggulan
            </h2>
            <nav className="space-y-1">
              {layananUnggulan.map((item, index) => {
                const content = (
                  <>
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                      {index + 1}
                    </span>
                    {item.label}
                  </>
                );
                const className =
                  "block w-full rounded-lg px-3 py-3 text-left text-sm leading-snug transition hover:bg-blue-50 hover:text-blue-800";

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <button key={item.label} type="button" className={className}>
                    {content}
                  </button>
                );
              })}
            </nav>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 border-l-4 border-amber-400 pl-3 font-bold text-blue-950">
              Aplikasi SIMAN
            </h2>
            <nav className="space-y-1">
              {aplikasiSiman.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition hover:bg-blue-50 hover:text-blue-800"
                >
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  {item}
                </button>
              ))}
            </nav>
          </section>
        </aside>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex border-b border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab("syarat")}
              className={`flex-1 px-4 py-4 text-sm font-bold transition sm:text-base ${
                activeTab === "syarat"
                  ? "border-b-2 border-blue-700 bg-blue-50 text-blue-800"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Persyaratan &amp; Jangka Waktu
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("alur")}
              className={`flex-1 px-4 py-4 text-sm font-bold transition sm:text-base ${
                activeTab === "alur"
                  ? "border-b-2 border-blue-700 bg-blue-50 text-blue-800"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Alur Permohonan
            </button>
          </div>

          {activeTab === "syarat" ? (
            <div className="p-6 sm:p-8">
              <div className="mb-7 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">Persyaratan</p>
                  <p className="mt-1 font-bold text-blue-950">Dokumen tercantum di bawah</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">Jangka Waktu</p>
                  <p className="mt-1 font-bold text-blue-950">Sesuaikan jenis layanan</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">Biaya</p>
                  <p className="mt-1 font-bold text-blue-950">Gratis / sesuai ketentuan</p>
                </div>
              </div>

              <h3 className="mb-4 text-lg font-bold text-blue-950">Daftar Persyaratan</h3>
              <div className="grid gap-3">
                {persyaratan.map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    <input type="checkbox" className="mt-0.5 h-5 w-5 accent-blue-700" />
                    <span className="text-sm leading-relaxed sm:text-base">{item}</span>
                  </label>
                ))}
              </div>

              <p className="mt-6 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 text-sm text-slate-700">
                Pastikan dokumen disiapkan sesuai jenis permohonan. Persyaratan tambahan dapat
                berbeda untuk setiap layanan.
              </p>
            </div>
          ) : (
            <div className="p-6 sm:p-8">
              <h3 className="mb-6 text-lg font-bold text-blue-950">Alur Permohonan</h3>
              <ol className="relative border-l-2 border-blue-200 pl-6">
                {[
                  ["Pilih layanan", "Pilih jenis layanan PKKNL yang sesuai kebutuhan."],
                  ["Siapkan persyaratan", "Lengkapi dan periksa seluruh dokumen persyaratan."],
                  ["Ajukan permohonan", "Sampaikan permohonan melalui kanal atau aplikasi yang ditetapkan."],
                  ["Verifikasi", "Petugas melakukan pemeriksaan kelengkapan dan validasi berkas."],
                  ["Pemrosesan", "Permohonan diproses sesuai ketentuan yang berlaku."],
                  ["Hasil layanan", "Persetujuan atau penolakan diterbitkan kepada pemohon."],
                ].map(([title, description], index) => (
                  <li key={title} className="mb-7 last:mb-0">
                    <span className="absolute -left-[17px] flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="rounded-lg border border-slate-200 p-4">
                      <h4 className="font-bold text-blue-950">{title}</h4>
                      <p className="mt-1 text-sm text-slate-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
