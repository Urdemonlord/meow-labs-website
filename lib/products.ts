// Produk milik MeowLabs yang dipromosikan di website: halaman /produk,
// section produk di homepage, dan footer. Deskripsi TOEFL, GenCV, dan
// meowlabs ai disamakan dengan katalog produk di repo meowlabs-academy.

// Label status harus jujur dan akurat saat dipublikasikan.
export type ProductStatus = "Tersedia" | "Beta" | "Eksperimen"

// Pola visual abstrak per produk, dipakai selama belum ada screenshot.
export type ProductPattern = "grid" | "rings" | "bars" | "dots"

export interface Product {
  slug: string
  name: string
  url: string
  status: ProductStatus
  // Label pendek untuk kartu produk.
  tagline: string
  description: string
  pattern: ProductPattern
  // Screenshot produk; bila diisi, dipakai menggantikan pola abstrak.
  screenshot?: string
}

export const products: Product[] = [
  {
    slug: "meowlabs-ai",
    name: "meowlabs ai",
    url: "https://ai.meowlabs.id/",
    status: "Tersedia",
    tagline: "Ide jadi aplikasi",
    description: "Ceritakan ide aplikasimu, AI menyusun kode yang langsung jalan lengkap dengan preview.",
    pattern: "grid",
  },
  {
    slug: "ordo",
    name: "Ordo",
    url: "https://pos.meowlabs.id/",
    status: "Beta",
    tagline: "Kasir untuk toko emas",
    description:
      "Aplikasi kasir toko emas: stok per kadar dan gram, nota, buyback, scan barcode, dan sinkron antarperangkat. Sedang diuji di toko percontohan.",
    pattern: "bars",
  },
  {
    slug: "iris",
    name: "IRIS",
    url: "https://mail.meowlabs.id/",
    status: "Tersedia",
    tagline: "Email bisnis di server sendiri",
    description:
      "Webmail open source buatan MeowLabs, dipasang bersama mail server Stalwart di VPS Anda. Tanpa biaya per user, mailbox hingga 75 akun.",
    pattern: "rings",
  },
  {
    slug: "kirana",
    name: "Kirana",
    url: "https://kirana.meowlabs.id/",
    status: "Tersedia",
    tagline: "Latihan CAT CPNS",
    description:
      "Latihan soal CPNS model CAT: 220 soal, simulasi 110 soal dalam 100 menit, dan data formasi yang diperbarui.",
    pattern: "dots",
  },
  {
    slug: "antithesa",
    name: "ANTITHESA",
    url: "https://antithesa.meowlabs.id/",
    status: "Tersedia",
    tagline: "Uji keamanan dengan agent AI",
    description:
      "Agent AI menguji web, API, dan infrastruktur milik Anda, lalu melaporkan celah yang terbukti beserta buktinya. Mulai Rp99 ribu per bulan.",
    pattern: "grid",
  },
  {
    slug: "academy",
    name: "MeowLabs Academy",
    url: "https://academy.meowlabs.id/",
    status: "Tersedia",
    tagline: "Learn · Build · Ship",
    description: "Platform belajar teknologi dari MeowLabs: kursus, dokumentasi, dan proyek nyata.",
    pattern: "rings",
  },
  {
    slug: "toefl",
    name: "TOEFL MeowLabs",
    url: "https://toefl.meowlabs.id/",
    status: "Tersedia",
    tagline: "Latihan TOEFL ITP",
    description: "Latihan TOEFL ITP gratis: 450 soal, simulasi penuh berwaktu, dan bisa dipakai offline.",
    pattern: "bars",
  },
  {
    slug: "gencv",
    name: "GenCV",
    url: "https://gencv.meowlabs.id/",
    status: "Tersedia",
    tagline: "CV ramah ATS",
    description: "Bikin CV ramah ATS dengan bantuan AI, cocokkan dengan lowongan, lalu ekspor ke PDF atau DOCX.",
    pattern: "dots",
  },
  {
    slug: "deepclone",
    name: "DeepClone",
    url: "https://deepclone.meowlabs.id/",
    status: "Tersedia",
    tagline: "Simulasi konsumen Indonesia",
    description:
      "Simulasikan perilaku konsumen Indonesia dan eksplorasi peluang pasar dengan AI, sebelum produk diluncurkan.",
    pattern: "rings",
  },
  {
    slug: "ayokerja",
    name: "Ayo Kerja",
    url: "https://ayokerja.meowlabs.id/",
    status: "Tersedia",
    tagline: "Lowongan remote dan onsite",
    description: "Lowongan kerja remote dan onsite dikumpulkan di satu tempat, diperbarui setiap hari.",
    pattern: "bars",
  },
  {
    slug: "gladi",
    name: "Gladi",
    url: "https://gladi.meowlabs.id/",
    status: "Tersedia",
    tagline: "Latihan sidang skripsi",
    description: "Latihan presentasi dan tanya jawab sidang skripsi dengan AI, dari naskah Anda sendiri.",
    pattern: "grid",
  },
  {
    slug: "stereonism",
    name: "Stereonism",
    url: "https://stereonism.meowlabs.id/",
    status: "Tersedia",
    tagline: "Pemutar musik Android",
    description: "Pemutar musik Android dengan video musik resmi, lirik tersinkron, dan mode hemat kuota.",
    pattern: "dots",
  },
  {
    slug: "paws",
    name: "Paws",
    url: "https://paws.meowlabs.id/",
    status: "Beta",
    tagline: "Ruang kerja untuk agent AI",
    description:
      "Workspace open source untuk menjalankan dan mengawasi agent AI dari akun AI Anda sendiri.",
    pattern: "grid",
  },
  {
    slug: "aksaria",
    name: "Aksaria",
    url: "https://aksaria.meowlabs.id/",
    status: "Beta",
    tagline: "Belajar bahasa untuk kerja",
    description:
      "Latihan Mandarin HSK 1, Inggris A1, dan simulasi wawancara kerja serta mensetsu, dalam Bahasa Indonesia.",
    pattern: "rings",
  },
]

// Tambahkan UTM agar kunjungan dari website terlihat di analitik produk
// tujuan. medium membedakan asalnya, misalnya "produk" atau "homepage".
export function productHref(product: Product, medium: string) {
  const url = new URL(product.url)
  url.searchParams.set("utm_source", "meowlabs-website")
  url.searchParams.set("utm_medium", medium)
  return url.toString()
}
