# Portal KPKNL Lhokseumawe (Next.js + Supabase + Google Sheets)

- Lot lelang -> Supabase (`lots`). Tiket layanan -> Google Sheets via Google Apps Script.

## Jalankan
1. `npm install`
2. `cp .env.example .env.local` dan isi nilainya.
3. Supabase: jalankan `supabase/migrations/*.sql` (opsional `supabase/seed.sql` untuk dev).
4. `npm run dev`

## Google Sheets (tiket)
1. Buat Google Sheet baru -> **Extensions > Apps Script**.
2. Tempel isi `apps-script/Code.gs`, simpan.
3. **Project Settings > Script properties** -> tambah `SHARED_SECRET` = string acak panjang (mis. `openssl rand -hex 32`).
4. **Deploy > New deployment > Web app**: *Execute as* **Me**, *Who has access* **Anyone**. Salin URL `/exec`.
5. Isi `.env.local`: `GAS_WEB_APP_URL` = URL tadi, `GAS_SHARED_SECRET` = nilai yang sama dengan langkah 3.
6. Sheet `Tiket` + header dibuat otomatis saat tiket pertama masuk/dicari.
7. Petugas mengubah kolom `status` dan `position_note` langsung di sheet; `updated_at` terisi otomatis dan langsung terbaca di website.

Setiap perubahan kode Apps Script butuh **Manage deployments > Edit > New version**.
