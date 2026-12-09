# Helpdesk D.P

PWA Helpdesk D.P memakai Next.js App Router, Payload CMS, PostgreSQL, Tailwind, dan autentikasi aplikasi terpisah dari editor Payload CMS. Avatar produksi disimpan di Supabase Storage melalui S3 Protocol, bukan filesystem host.

## Menjalankan

1. Salin `.env.example` menjadi `.env` lalu isi koneksi PostgreSQL, `PAYLOAD_SECRET`, serta kredensial Supabase S3.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Buat editor CMS pertama pada `/admin`; akun aplikasi yang dibuat melalui `/register` tidak dapat digunakan untuk masuk ke sana.

Untuk produksi gunakan HTTPS. Buat bucket Supabase bernama `helpdesk-avatars` sebagai bucket publik, lalu aktifkan S3 Protocol dan buat S3 access key khusus server. Jangan pernah memberi awalan `NEXT_PUBLIC_` pada access key, secret, atau `PAYLOAD_SECRET`. PWA akan meregistrasikan service worker dan menawarkan pemasangan saat browser mendukungnya.
