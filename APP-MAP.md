# APP-MAP: meowlabs.id website

Dibuat: 19 Desember 2026
Checkout: `~/workspace/meowlabs-santa-web`
Situs penuh Next.js, commit 17 Desember 2026 (Santa/salju, wordmark Archivo 600). Nav utama (Layanan, Produk, Agen AI, Mockup, Karya, Catatan, Tentang, WhatsApp): `components/navigation.tsx`. Layout global: `app/layout.tsx`, footer `components/footer.tsx`, salju `components/snowfall.tsx`.

| Layar/Route | Seksi/tombol utama | File pemilik |
|---|---|---|
| `/` Beranda | Hero, logo strip, manifesto, pendiri, capabilities, products, changelog, process, clients, notes, CTA | `app/page.tsx` |
| `/#layanan` Layanan | Seksi layanan di beranda | `components/home/home-capabilities.tsx` |
| `/produk` Produk | Daftar produk MeowLabs, Diskusikan Proyek | `app/produk/page.tsx` |
| `/agen` Agen AI | Tim AI untuk website dan aplikasi | `app/agen/page.tsx` |
| `/mockup` Mockup | Studio mockup website gratis | `app/mockup/page.tsx` |
| `/karya` Karya | Website dan sistem untuk klien, Diskusikan Proyek | `app/karya/page.tsx` |
| `/blog` Catatan | Daftar catatan | `app/blog/page.tsx` |
| `/blog/1` | Artikel PWA dan tren web | `app/blog/1/page.tsx` |
| `/blog/2` | Artikel SEO lokal Semarang | `app/blog/2/page.tsx` |
| `/blog/3` | Artikel website vs aplikasi mobile UMKM | `app/blog/3/page.tsx` |
| `/about` Tentang | Studio teknologi independen dari Semarang | `app/about/page.tsx` |
| `/layanan/[slug]` | Halaman detail layanan per slug | `app/layanan/[slug]/page.tsx` |
| `/jasa-pembuatan-website-semarang` | Konsultasi Gratis, Lihat Paket Harga, FAQ jasa website Semarang | `app/jasa-pembuatan-website-semarang/page.tsx` |
| `/chatbot` | Chatbot asisten virtual | `app/chatbot/page.tsx` |
| `/lab` Lab | Produk kecil dan eksperimen, Lihat produk utama | `app/lab/page.tsx` |
| `/changelog` | Yang baru dari MeowLabs | `app/changelog/page.tsx` |
| `/kebijakan-privasi` | Kebijakan privasi | `app/kebijakan-privasi/page.tsx` |
| `/syarat-ketentuan` | Syarat dan ketentuan | `app/syarat-ketentuan/page.tsx` |
| Route tak dikenal | Halaman 404 | `app/not-found.tsx` |

Motion beranda: marquee logo di `home-logo-strip.tsx` plus CSS `ml-marquee` di `app/globals.css`, count-up angka klien di `components/home/count-up.tsx`, dial proses di `components/home/process-figure-live.tsx`. Semuanya mati untuk prefers-reduced-motion. Komponen beranda di `components/home/home-hero.tsx`, `components/home/home-logo-strip.tsx`, `components/home/home-manifesto.tsx`, `components/home/home-founder.tsx`, `components/home/home-products.tsx`, `components/home/home-changelog.tsx`, `components/home/home-process.tsx`, `components/home/home-clients.tsx`, `components/home/home-notes.tsx`, `components/home/home-cta.tsx`. Konten halaman: `components/about-page-content.tsx`, `components/agents-page-content.tsx`, `components/chatbot-page-content.tsx`, `components/mockup-page-content.tsx`, `components/service-page.tsx`. Chat melayang: `components/working-floating-chat.tsx`, WhatsApp: `components/whatsapp-widget.tsx`.

## Backend/API

| Route API | File pemilik |
|---|---|
| `POST /api/chat` | `app/api/chat/route.ts` |
| `GET /api/csrf-token` | `app/api/csrf-token/route.ts` |

Aturan: agent yang mengubah UI wajib memperbarui peta ini di perubahan yang sama.
