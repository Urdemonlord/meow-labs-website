import assert from "node:assert/strict"
import { describe, test } from "node:test"

import {
  buildWhatsAppUrl,
  buildWhatsAppUrl2,
  withSource,
} from "../lib/whatsapp.ts"

// Nomor ditulis literal, bukan mengimpor konstanta dari modul yang dites,
// supaya perubahan nomor yang salah di lib/whatsapp.ts ikut tertangkap.
// Nomor utama sama dengan kontak WhatsApp di README.md dan app/layout.tsx.
const NOMOR_ADMIN_UTAMA = "62895386288683"
const NOMOR_ADMIN_KEDUA = "6281325476958"

describe("withSource", () => {
  test("menempel label asal di akhir pesan", () => {
    assert.equal(
      withSource("Halo, saya mau tanya harga", "halaman produk"),
      "Halo, saya mau tanya harga\n\n(dari: halaman produk)",
    )
  })

  test("tanpa asal, pesan tidak berubah", () => {
    assert.equal(withSource("Halo"), "Halo")
    assert.equal(withSource("Halo", undefined), "Halo")
    assert.equal(withSource("Halo", ""), "Halo")
  })
})

describe("buildWhatsAppUrl", () => {
  test("mengarah ke nomor admin utama", () => {
    const url = new URL(buildWhatsAppUrl("Halo"))
    assert.equal(url.origin + url.pathname, "https://api.whatsapp.com/send")
    assert.equal(url.searchParams.get("phone"), NOMOR_ADMIN_UTAMA)
    assert.equal(url.searchParams.get("text"), "Halo")
  })

  test("pesan di-encode: spasi, &, baris baru, dan label asal utuh setelah decode", () => {
    const raw = buildWhatsAppUrl("Halo & selamat pagi\nSaya mau konsultasi", "beranda")
    assert.ok(!raw.includes(" "), "URL tidak boleh mengandung spasi mentah")
    const url = new URL(raw)
    assert.equal(
      url.searchParams.get("text"),
      "Halo & selamat pagi\nSaya mau konsultasi\n\n(dari: beranda)",
    )
  })

  test("karakter khusus URL di pesan tidak merusak parameter phone", () => {
    const url = new URL(buildWhatsAppUrl("harga? a=b #promo 100%"))
    assert.equal(url.searchParams.get("phone"), NOMOR_ADMIN_UTAMA)
    assert.equal(url.searchParams.get("text"), "harga? a=b #promo 100%")
  })
})

describe("buildWhatsAppUrl2", () => {
  test("mengarah ke nomor admin kedua, bukan nomor utama", () => {
    const url = new URL(buildWhatsAppUrl2("Halo", "footer"))
    assert.equal(url.searchParams.get("phone"), NOMOR_ADMIN_KEDUA)
    assert.notEqual(NOMOR_ADMIN_KEDUA, NOMOR_ADMIN_UTAMA)
    assert.equal(url.searchParams.get("text"), "Halo\n\n(dari: footer)")
  })
})

describe("nomor admin", () => {
  test("format internasional Indonesia tanpa tanda plus atau spasi", () => {
    for (const phone of [NOMOR_ADMIN_UTAMA, NOMOR_ADMIN_KEDUA]) {
      assert.match(phone, /^62\d{9,13}$/)
    }
  })
})
