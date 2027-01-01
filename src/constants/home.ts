import type { Lot } from "@/types";

const day = 86_400_000;
const inDays = (d: number) => new Date(Date.now() + d * day).toISOString();

export const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAlj3wrkzWrf1TRigfcUQEE11TOumIGjNmufNiavbngHZgNDCVgXfGPhpM_dwGIhkluc5pQW5rBfOBGcr9QTTJ31iVy4ObOQjbOirPlqZ7aMGvAsXQ8NRq9e5RT_4E0gD_2Q81XXxnRB4HPUOmwGHGsnwcrbePQNCoqg4ckW3g_Yw_iTyoZPqdDvusDs0GWKZdxRJNlAIqrHcJ7t9j6S7PjBDKwzHmVRsk8h2KHjgQ";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Layanan", href: "#layanan" },
  // { label: "FAQ", href: "#faq" },
  { label: "FAQ", href: "https://www.djkn.kemenkeu.go.id/faq", target: "_blank" },
  // { label: "Lacak Tiket", href: "#lacak-tiket" },
  { label: "Kontak Kami", href: "#kontak" },
];

export const STATS = [
  { value: "450+", label: "Lot Lelang Terealisasi", sub: "Tingkat laku 94.2%", color: "text-tertiary-fixed" },
  { value: "100%", label: "Transparan & Terverifikasi", sub: "Bebas Gratifikasi", color: "text-secondary-fixed" },
  { value: "Rp 120M+", label: "Penerimaan Negara (PNBP)", sub: "Kontribusi Fiskal Daerah", color: "text-tertiary-fixed-dim" },
  { value: "98%", label: "Kepuasan Pemohon", sub: "Survei IKM Triwulan III", color: "text-surface" },
];

export const SERVICES = [
  { icon: "account_balance", iconImage: "/images/logo-djkn.png", badge: "BMN & Aset", title: "Pengelolaan Kekayaan Negara", href: "/pkn", accent: "primary",
    text: "Pelayanan optimalisasi pemanfaatan, penetapan status penggunaan, pengawasan, serta pemindahtanganan Barang Milik Negara (BMN) yang transparan dan akuntabel." },
  { icon: "query_stats", iconImage: "/images/logo-djkn.png",badge: "Valuasi Resmi", title: "Penilaian", href: "/penilaian", accent: "gold",
    text: "Penilaian independen dan profesional terhadap properti, tanah, bangunan, maupun aset non-properti untuk penaksiran nilai limit lelang dan pemanfaatan BMN." },
  { icon: "assignment_turned_in", iconImage: "/images/logo-djkn.png", badge: "PUPN Aceh", title: "Piutang Negara", href: "/piutang", accent: "primary",
    text: "Pengurusan piutang macet instansi pemerintah, penagihan, penertiban surat paksa, hingga penyelesaian hak tagih keuangan negara secara persuasif dan yuridis." },
  { icon: "gavel", iconImage: "/images/logo-djkn.png", badge: "e-Auction Daring", title: "Lelang", href: "/lelang", accent: "gold",
    text: "Penyelenggaraan lelang eksekusi, lelang non-eksekusi wajib, dan lelang sukarela berbasis daring secara objektif, kompetitif, dan berkekuatan hukum tetap." },
];

export const FAQS = [
  { q: "Bagaimana syarat pendaftaran akun lelang di lelang.go.id?",
    a: "Pemohon cukup menyiapkan e-KTP, NPWP, nomor ponsel aktif, alamat email, dan rekening bank atas nama sendiri. Registrasi dilakukan mandiri di portal resmi lelang.go.id dan verifikasi identitas diproses dalam 1x24 jam kerja." },
  { q: "Bagaimana ketentuan penyetoran uang jaminan lelang?",
    a: "Uang jaminan disetorkan dalam nominal utuh sesuai pengumuman lelang ke Virtual Account (VA) kas negara yang diperoleh setelah menekan tombol ikuti lelang, paling lambat 1 hari kalender sebelum penawaran ditutup. Jika tidak menang, uang jaminan dikembalikan 100% ke rekening asal." },
  { q: "Kapan dan bagaimana cara mengambil Kutipan Risalah Lelang?",
    a: "Pemenang lelang yang telah melunasi pokok lelang dan bea lelang dalam 5 hari kerja dapat mengajukan pengambilan Kutipan Risalah Lelang di loket APT KPKNL Lhokseumawe dengan membawa bukti pelunasan dan kartu identitas asli." },
  { q: "Apakah layanan pengurusan Barang Milik Negara (BMN) dipungut biaya?",
    a: "Seluruh pelayanan pengelolaan BMN, permohonan penilaian, dan konsultasi di KPKNL Lhokseumawe tidak dipungut biaya dan bebas gratifikasi. Pembayaran resmi hanya berlaku untuk PNBP dengan billing resmi Kementerian Keuangan (SIMPONI)." },
];

export const WA_URL = "https://wa.me/6285259967220";

/** Dipakai hanya jika Supabase belum dikonfigurasi atau tabel `lots` masih kosong. */
export const FALLBACK_LOTS: Lot[] = [
  { id: "1", lot_number: "LOT #01-LHK/2025", status: "open", title: "Tanah & Bangunan Komersial SHM 450 m² Strategis",
    description: "Lelang Eksekusi Hak Tanggungan. Lokasi tepat di jalur arteri perdagangan pusat kota Lhokseumawe.",
    location: "Banda Sakti, Kota Lhokseumawe, Aceh", limit_value: 1_450_000_000, deposit: 300_000_000, deadline: inDays(3),
    image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO3xcE86al-R4Zbc4-UlHhe1ZKi8nDMZJdmKpvohLnyEl_1IBrG475Hz2wh0dhDH7-sRicWM4p_1VWlO56IfyWsiTA-RiQtfWA2VG33RsEQj-R55p1k_iS0ysP7wKgVLBWIJI2gAVVipU6yt4JrCRMaJQ9DsP-27B5UkVAdzPMymo1X6vYyRliPjLlz_D18y8Xj3rQMVHnzjdAj2zToM9MbONganQf0qEeMP3UB1M" },
  { id: "2", lot_number: "LOT #02-LHK/2025", status: "closed", title: "1 Unit Kendaraan Operasional Roda 4 Dinas Kemenkeu",
    description: "Lelang Non-Eksekusi Wajib BMN. Kondisi baik, dokumen STNK dan BPKB lengkap siap balik nama pembeli.",
    location: "Kantor KPKNL Lhokseumawe, Aceh", limit_value: 89_500_000, deposit: 20_000_000, deadline: inDays(5),
    image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgE0xXsn5Y4yG0vlNIkC-nVRVEjsuRyd-PDKq-QQ2pWcvhzp9RuvsZGx7t5GjbHYW-X1kYWVWI0b584o8VOSJEwB7q22HVdCCxPt9ghWK6iMftUs4m6aZ6xr7lF7oPOWrH3QcUiIhuzBI1wZPGaBCxqjvw1WEup08ARSoc4Ei4OfV3suxq8yvk-iG69pBophJuDfpSvRL6U7M8I8kEQW0dJkbcZwZdOu6wyME_C5w" },
  { id: "3", lot_number: "LOT #03-LHK/2025", status: "open", title: "Rumah Tinggal Hunian Nyaman SHM 320 m²",
    description: "Lelang Eksekusi Pengadilan Negeri. Kawasan tenang, akses jalan aspal 6 meter, bebas banjir.",
    location: "Muara Dua, Kota Lhokseumawe, Aceh", limit_value: 675_000_000, deposit: 135_000_000, deadline: inDays(7),
    image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeNodazD6w5k7zLPC2Hxaik8GwUc07tZIyFRqDkyqWekFl6Bn3krT7TXXn9j61QBpAlZdbaSJyqxXxKU-RRCY6dmAsy-XcTppbjOD65GtnL8yTo0X1_UVY1xGm1OScXJAQ-6RKquNfFi4shm6_5ZDgiS0_Ogc0Lu-HUQjgMHXYbnf1oCSGw3JNT8xU3AofVY4PXMP2ARgUjMLpnLt2DW4IatFhgTYuRHdYDyeJvdg" },
];
