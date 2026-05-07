# Pokemon Card Store

Proyek ini adalah aplikasi web untuk toko kartu Pokemon yang dibangun menggunakan [Next.js](https://nextjs.org), sebuah framework React untuk web development.

## Fitur Utama

- Tampilan kartu Pokemon dengan detail lengkap
- Sistem keranjang belanja
- Halaman admin untuk manajemen
- UI responsif menggunakan komponen Shadcn/ui
- Dukungan untuk sorting, filtering, dan pagination

## Prasyarat

Sebelum menjalankan proyek ini, pastikan Anda memiliki:

- [Node.js](https://nodejs.org/) versi 18 atau lebih tinggi
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/) atau [pnpm](https://pnpm.io/)

## Instalasi

1. **Clone repository ini:**
   ```bash
   git clone <URL-repository-ini>
   cd pokemon-card-store
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

## Menjalankan Proyek

1. **Jalankan server development:**
   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```

2. **Buka browser dan akses:**
   [http://localhost:3000](http://localhost:3000)

   Halaman akan terbuka secara otomatis, dan aplikasi akan reload otomatis saat Anda melakukan perubahan pada kode.

## Struktur Proyek

```
pokemon-card-store/
├── src/
│   ├── app/                 # Halaman Next.js App Router
│   │   ├── layout.tsx       # Layout utama
│   │   ├── page.tsx         # Halaman utama
│   │   ├── admin/           # Halaman admin
│   │   └── cart/            # Halaman keranjang
│   ├── components/          # Komponen React
│   │   ├── PokemonCard.tsx  # Komponen kartu Pokemon
│   │   ├── Providers.tsx    # Providers untuk context
│   │   └── ui/              # Komponen UI Shadcn/ui
│   ├── hooks/               # Custom hooks
│   ├── lib/                 # Utility functions
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── docs/                    # Dokumentasi API dan fitur
└── package.json             # Dependencies dan scripts
```

## Scripts yang Tersedia

- `npm run dev` - Jalankan server development
- `npm run build` - Build aplikasi untuk production
- `npm run start` - Jalankan aplikasi production
- `npm run lint` - Jalankan ESLint untuk pemeriksaan kode

## Teknologi yang Digunakan

- **Next.js** - Framework React untuk web
- **TypeScript** - Untuk type safety
- **Tailwind CSS** - Untuk styling
- **Shadcn/ui** - Komponen UI yang dapat dikustomisasi
- **ESLint** - Untuk linting kode

## Deployment

Proyek ini dapat di-deploy ke platform seperti Vercel, Netlify, atau server lainnya yang mendukung Next.js.

Untuk deploy ke Vercel:

1. Push kode ke repository GitHub
2. Connect repository ke Vercel
3. Deploy otomatis akan dilakukan

## Kontribusi

Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch baru untuk fitur Anda
3. Commit perubahan Anda
4. Push ke branch Anda
5. Buat Pull Request

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file LICENSE untuk detail lebih lanjut.

## Dukungan

Jika Anda memiliki pertanyaan atau masalah, silakan buat issue di repository ini.
