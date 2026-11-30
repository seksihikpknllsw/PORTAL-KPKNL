# Portal KPKNL Lhokseumawe (Next.js + Supabase)

1. `npm install`
2. `cp .env.example .env.local` lalu isi URL dan anon key Supabase.
3. Jalankan `supabase/migrations/20260101000000_home_page.sql` (SQL Editor atau `supabase db push`).
4. (Opsional, dev saja) jalankan `supabase/seed.sql`.
5. `npm run dev` -> http://localhost:3000

Tanpa konfigurasi Supabase, beranda tetap tampil memakai data contoh dan pelacakan tiket menampilkan pesan "belum dikonfigurasi".
