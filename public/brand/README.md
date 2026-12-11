# Aset logo Meow Labs

Sistem logo dari mark resmi yang sudah ada. Mark tidak digambar
ulang: alpha `meowlabs-mark-ink.png` di-trace jadi satu path vektor
(IoU 0,9975 lawan alpha sumber pada 512px), path yang sama dipakai
semua varian. Wordmark "meowlabs" Archivo 600 tracking -0,02em,
sudah jadi outline, SVG mandiri tanpa font. Bangun ulang dengan
`scripts/build-brand-assets.py` dari root repo.

Warna kit: ink `#16130F`, paper `#F7F7F2`, mono `#000000`.

## Daftar aset

| Aset | Pakai di | SVG | PNG |
|---|---|---|---|
| Logo penuh gelap | latar terang | `meowlabs-logo-ink.svg` | `meowlabs-logo-ink.png` 2048px |
| Logo penuh terang | latar gelap | `meowlabs-logo-paper.svg` | `meowlabs-logo-paper.png` 2048px |
| Logo penuh mono | cetak satu warna, stempel | `meowlabs-logo-mono.svg` | `meowlabs-logo-mono.png` 2048px |
| Ikon gelap | latar terang, avatar, favicon | `meowlabs-mark-ink.svg` | `meowlabs-mark-ink-1024.png` |
| Ikon terang | latar gelap | `meowlabs-mark-paper.svg` | `meowlabs-mark-paper-1024.png` |
| Ikon mono | cetak satu warna, stempel | `meowlabs-mark-mono.svg` | `meowlabs-mark-mono-1024.png` |

Semua latar transparan. File lama `meowlabs-mark-ink.webp` dan
`meowlabs-mark-paper.webp` tetap dipakai komponen situs.

## Aturan pakai

- Ruang kosong minimal selebar telinga mark di semua sisi.
- Ukuran minimal: logo penuh 96px lebar, ikon 16px.
- Jangan ganti warna di luar tiga varian ini.
- Jangan regangkan, putar, beri bayangan, atau outline.
- Di latar foto ramai, pakai varian paper di atas bidang ink,
  atau ink di atas bidang paper.
