"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui-icon";
import { TrackTicketForm } from "./TrackTicketForm";
import { FAQS, WA_URL } from "@/constants/home";

export function TrackAndFaq() {
  const [activeFaqTab, setActiveFaqTab] = useState("penilaian");
  const faqTabs = [
    { id: "pkn", label: "Pengelolaan Kekayaan Negara" },
    { id: "penilaian", label: "Penilaian" },
    { id: "piutang", label: "Piutang" },
    { id: "lelang", label: "Lelang" },
  ];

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
              <h3 className="mt-1 text-headline-md font-extrabold tracking-tight">Pertanyaan Seputar Layanan DJKN</h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">Pilih bidang layanan untuk melihat pertanyaan yang sering diajukan.</p>
            </div>
            <div role="tablist" aria-label="Kategori pertanyaan" className="mb-5 flex gap-2 overflow-x-auto border-b border-outline-variant pb-2">
              {faqTabs.map((tab) => (
                <button
                  key={tab.id}
                  id={`faq-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeFaqTab === tab.id}
                  aria-controls="faq-tabpanel"
                  onClick={() => setActiveFaqTab(tab.id)}
                  className={`shrink-0 rounded-lg px-3 py-2 text-label-md font-bold transition-colors ${
                    activeFaqTab === tab.id
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div id="faq-tabpanel" role="tabpanel" aria-labelledby={`faq-tab-${activeFaqTab}`} className="space-y-3">
              {activeFaqTab === "penilaian" && (
                <>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Penilaian apa saja yang dilakukan oleh Penilai Pemerintah?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <ol className="mt-3 list-decimal space-y-1 pl-6 pt-2 text-body-sm leading-relaxed text-on-surface-variant">
                      <li>Penilaian Properti</li>
                      <li>Penilaian Bisnis</li>
                      <li>Penilaian Sumber Daya Alam</li>
                    </ol>
                  </details>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Bagaimana Prosedur Permohonan Penilaian di Lingkungan DJKN?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <ol className="mt-3 list-decimal space-y-3 pl-6 pt-2 text-body-sm leading-relaxed text-on-surface-variant">
                      <li>Pemohon menyampaikan surat permohonan penilaian beserta dokumen yang disyaratkan kepada Direktur Penilaian, Kepala Kanwil DJKN, atau Kepala KPKNL melalui Sistem Informasi Penilaian DJKN.</li>
                      <li>
                        Permohonan diterima dan diteliti oleh pejabat berwenang, kemudian ditindaklanjuti Penilai Pemerintah melalui:
                        <ol className="mt-2 list-[lower-alpha] space-y-1 pl-5">
                          <li>Verifikasi permohonan penilaian;</li>
                          <li>Pengumpulan data dan informasi; dan</li>
                          <li>Penyusunan laporan penilaian.</li>
                        </ol>
                      </li>
                      <li>Jika data belum lengkap, Penilai Pemerintah meminta kelengkapan data. Pemohon menyampaikannya paling lambat 15 hari kerja sejak tanggal surat permintaan. Jika tidak dipenuhi, berkas dikembalikan secara tertulis.</li>
                      <li>Jika diperlukan data tambahan atau konfirmasi objek, Penilai Pemerintah menyampaikan Berita Acara Tambahan Kebutuhan Data (BATKD). Tambahan data disampaikan paling lambat 15 hari kerja sejak BATKD ditandatangani; permohonan dikembalikan jika tidak dipenuhi.</li>
                      <li>Setelah pengumpulan data dan informasi selesai, Penilai Pemerintah menyusun laporan penilaian.</li>
                    </ol>
                  </details>
                </>
              )}

              {activeFaqTab === "piutang" && (
                <>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Apa yang dimaksud dengan Piutang Negara?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">Piutang Negara adalah sejumlah uang yang wajib dibayarkan kepada negara atau yang dikuasai oleh negara berdasarkan peraturan perundang-undangan, perjanjian, atau sebab lain yang sah dan dapat dipertanggungjawabkan.</p>
                  </details>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Siapa yang bertanggung jawab dalam pengurusan Piutang Negara?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">Pengurusan Piutang Negara dilakukan oleh Panitia Urusan Piutang Negara (PUPN), sedangkan DJKN berperan sebagai Sekretariat PUPN dan pelaksana teknis pengurusan piutang tersebut.</p>
                  </details>
                </>
              )}

              {activeFaqTab === "pkn" && (
                <>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Bagaimana tata cara registrasi Aplikasi SIMAN?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">Registrasi dilakukan melalui Aplikasi SIMAN resmi sesuai prosedur dan kewenangan satuan kerja. Untuk panduan registrasi serta pengaturan hak akses yang berlaku, hubungi pengelola SIMAN pada satuan kerja atau KPKNL.</p>
                  </details>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Bagaimana mengajukan persetujuan penjualan BMN?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">Satuan kerja mengajukan permohonan melalui kanal atau aplikasi yang ditetapkan, dengan dokumen pendukung sesuai jenis BMN. Pejabat yang berwenang dan persyaratan dapat berbeda menurut objek serta ketentuan yang berlaku; konsultasikan kelengkapan berkas dengan KPKNL sebelum mengajukan.</p>
                  </details>
                  <details className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="font-headline text-base font-bold group-open:text-primary">Apa syarat hibah Barang Rampasan Negara?</span>
                      <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pl-1 pt-2 text-body-sm leading-relaxed text-on-surface-variant">Persyaratan dan alur hibah bergantung pada status penetapan serta kewenangan pengelolaan Barang Rampasan Negara. Instansi pemohon perlu menyiapkan dokumen penetapan dan dokumen pendukung, lalu mengonfirmasi daftar persyaratan terkini kepada KPKNL atau instansi pengelola terkait.</p>
                  </details>
                </>
              )}

              {activeFaqTab === "lelang" && FAQS.map((f) => (
                <details key={f.q} className="group rounded-xl bg-surface-container-lowest p-4 shadow-sm transition-all open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                    <span className="font-headline text-base font-bold group-open:text-primary">{f.q}</span>
                    <Icon name="expand_more" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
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
