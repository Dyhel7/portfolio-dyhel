# Portofolio Dyhel

Website portofolio pribadi, tayang di [dyhel.my.id](https://dyhel.my.id).

Dibuat dengan Next.js 16, React 19, TypeScript, dan CSS Modules. Chatbot "Dyhel AI" memakai Gemini API.

## Menjalankan di komputer sendiri

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Chatbot butuh file `.env.local`. Tanpa key, bagian lain website tetap jalan.

```bash
GEMINI_API_KEY=isi-key-kamu
GEMINI_MODEL=gemini-3.6-flash # opsional, model cadangan
```

## Struktur

| Lokasi | Isi |
| --- | --- |
| `app/data/portfolio.ts` | Semua isi dari CV: pengalaman, pendidikan, skill, project |
| `app/data/metadata.ts`, `public/preview.png` | Judul dan gambar preview saat link dibagikan |
| `app/page.tsx` | Halaman Work |
| `app/components/demos/` | Simulasi project: Network Simulator, terminal MikroTik, topologi FTTH, monitoring NOC, kalender Satzu |
| `app/components/CyberText.tsx`, `SignalField.tsx`, `NocBot.tsx`, `Ticker.tsx` | Efek cyberpunk: teks decode, latar sinyal, ruang NOC, teks berjalan |
| `app/info/page.tsx` | Halaman Info |
| `app/components/` | Header, footer, intro, chatbot, dan animasi masuk |
| `app/api/chat/route.ts` | API chatbot |
| `app/globals.css` | Warna, font, dan gaya dasar |

Demo Network Simulator memuat `netsim.dyhel.my.id` di dalam halaman. Kalau situs itu nanti memasang header `X-Frame-Options` atau `frame-ancestors`, izinkan `dyhel.my.id`.

## Sebelum push

```bash
npm run lint
npm run build
```

Setiap push ke `main` otomatis tayang lewat Vercel.
