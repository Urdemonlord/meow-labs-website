import { productHref, products, type Product } from "@/lib/products"
import { labProjects } from "@/lib/lab"

// Catatan rilis untuk /changelog dan section "Yang baru" di homepage.
// Setiap entri harus berasal dari rilis yang sudah live, dengan tanggal
// rilis sebenarnya (diambil dari riwayat repo produk). Entri terbaru di atas.

export interface ChangelogEntry {
  // Tanggal rilis, format YYYY-MM-DD.
  date: string
  // Slug produk dari lib/products atau lib/lab, atau "website".
  product: string
  title: string
  summary: string
  items?: string[]
}

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-28",
    product: "ayokerja",
    title: "Ayo Kerja siap dipakai pencari kerja",
    summary:
      "Form lamaran dan filter lowongan remote menurut cakupan negara sudah live, dengan video perkenalan di Instagram dan Threads.",
  },
  {
    date: "2026-12-28",
    product: "stereonism",
    title: "Stereonism 1.10.13",
    summary:
      "Video musik resmi kini menggantikan sampul di layar Sedang Diputar, lengkap dengan pilihan Sampul/MV dan geser lirik per lagu.",
  },
  {
    date: "2026-12-27",
    product: "paws",
    title: "Paws jadi open source",
    summary: "Kode Paws diterbitkan publik di GitHub dengan lisensi MIT, sinkron dengan versi yang berjalan.",
  },
  {
    date: "2026-12-24",
    product: "deepclone",
    title: "DeepClone live",
    summary:
      "Simulasi perilaku konsumen Indonesia kini live di deepclone.meowlabs.id, dengan halaman publik yang ringkas dan tombol Coba simulasi.",
  },
  {
    date: "2026-12-12",
    product: "herd",
    title: "Universal Herd v0.5.0",
    summary:
      "Rilis terbaru server lokal open source kami. Herd kini menjalankan proyek PHP, Node, dan Python dari satu kontrol.",
    items: [
      "Serve Node dan Python, di samping PHP dan Laravel.",
      "Meilisearch dan penyimpanan S3 lokal untuk proyek Laravel.",
      "Share tunnel lewat Cloudflare dan Expose.",
    ],
  },
  {
    date: "2026-12-12",
    product: "ordo",
    title: "Ordo jalan di toko percontohan",
    summary:
      "Kasir toko emas kami kini punya profil toko di server dan sinkron antarperangkat, diuji langsung di HP kasir.",
    items: [
      "Scan barcode lewat kamera dan scanner fisik mode keyboard.",
      "Tampilan tablet: produk dan keranjang berdampingan.",
      "Nota per kadar dan gram yang muat di layar HP.",
    ],
  },
  {
    date: "2026-12-11",
    product: "antithesa",
    title: "ANTITHESA kembali live",
    summary:
      "Pengujian keamanan dengan agent AI kembali jalan, dengan harga paket yang sama antara halaman depan dan billing.",
    items: ["Basic Rp99 ribu, Pro Rp299 ribu, Instansi Rp999 ribu per bulan."],
  },
  {
    date: "2026-12-10",
    product: "kirana",
    title: "Data formasi CPNS diperbarui",
    summary: "Data formasi di Kirana diperbarui ke rilis terbaru instansi, 28.683 baris formasi.",
  },
  {
    date: "2026-12-07",
    product: "aksaria",
    title: "Inggris A1 dan latihan wawancara",
    summary:
      "Aksaria menambah track Inggris A1 dan simulasi wawancara kerja serta mensetsu, di samping Mandarin HSK 1.",
  },
  {
    date: "2026-11-23",
    product: "meowlabs-ai",
    title: "Mode video di meowlabs ai",
    summary: "Selain aplikasi web, meowlabs ai kini punya mode video yang bisa dibuka dari halaman /video.",
  },
  {
    date: "2026-10-29",
    product: "website",
    title: "Wajah baru meowlabs.id",
    summary: "Website MeowLabs didesain ulang sebagai studio teknologi, dengan halaman produk tersendiri.",
    items: [
      "Tampilan editorial baru di semua halaman.",
      "Halaman Produk untuk meowlabs ai, Academy, TOEFL, dan GenCV.",
      "Homepage lebih ringan di HP: waktu blokir main thread turun dari 1.050 ms ke 100 ms.",
      "Animasi ringan yang otomatis mati bila perangkat meminta gerak minimal.",
    ],
  },
  {
    date: "2026-10-26",
    product: "academy",
    title: "Masuk dengan passkey",
    summary: "Akun MeowLabs Academy kini bisa dibuka dengan passkey, tanpa kata sandi, lengkap dengan kode pemulihan.",
  },
  {
    date: "2026-10-24",
    product: "academy",
    title: "Empat course baru dan playground kode",
    summary: "Materi baru untuk pemula, plus tempat mencoba kode langsung di browser.",
    items: [
      "Course Ngoding Bareng AI, Git dan GitHub untuk Pemula, Python untuk Mengolah Data, dan Membuat Halaman Web dengan HTML, CSS, dan JavaScript.",
      "Playground kode dengan latihan yang dicek otomatis dan kuis singkat di tengah materi.",
      "Progres latihan, kuis, dan XP tersimpan ke akun.",
      "Masuk dengan Google atau tautan email.",
    ],
  },
  {
    date: "2026-10-14",
    product: "gencv",
    title: "Panduan CV dan preset region",
    summary: "GenCV kini punya halaman Artikel yang ditulis dari aturan yang benar-benar dipakai produknya.",
    items: [
      "Lima panduan, termasuk arti skor ATS dan cara membaca Job Match.",
      "Feed RSS untuk artikel baru.",
      "Preset region Inggris (UK) dan Eropa (EU).",
    ],
  },
  {
    date: "2026-10-06",
    product: "gencv",
    title: "GenCV versi baru",
    summary: "GenCV dibangun ulang dari generator sekali jalan menjadi workspace CV.",
    items: [
      "Editor dengan pratinjau PDF asli, menggantikan wizard langkah demi langkah.",
      "Analisis ATS yang bisa dijelaskan dan Job Match per lowongan.",
      "Enam template satu kolom yang ramah ATS.",
      "Saran AI yang ditinjau dulu sebelum dipakai dan tidak mengarang angka.",
      "Banyak CV dalam satu dashboard, tersimpan di perangkat.",
    ],
  },
]

const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
]

// Diformat manual agar hasilnya sama di server dan browser, tanpa
// bergantung pada zona waktu atau data locale Intl.
export function formatChangelogDate(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  return `${day} ${months[month - 1]} ${year}`
}

export function changelogEntryId(entry: ChangelogEntry) {
  return `${entry.date}-${entry.product}`
}

export function changelogProduct(entry: ChangelogEntry): Product | undefined {
  return products.find((product) => product.slug === entry.product)
}

// Tautan "Buka ..." untuk entri produk utama dan lab. Entri website
// tidak punya tautan keluar.
export function changelogEntryLink(entry: ChangelogEntry) {
  const product = changelogProduct(entry)
  if (product) return { name: product.name, href: productHref(product, "changelog") }
  const lab = labProjects.find((project) => project.slug === entry.product)
  if (lab) return { name: lab.name, href: lab.url }
  return undefined
}

export function changelogProductName(entry: ChangelogEntry) {
  const lab = labProjects.find((project) => project.slug === entry.product)
  return changelogProduct(entry)?.name ?? lab?.name ?? "meowlabs.id"
}
