import assert from "node:assert/strict"
import { describe, test } from "node:test"

import {
  MEOWLABS_ADMIN_PHONE,
  MEOWLABS_ADMIN2_PHONE,
  buildWhatsAppUrl,
  buildWhatsAppUrl2,
  withSource,
} from "../lib/whatsapp.ts"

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
    assert.equal(url.searchParams.get("phone"), MEOWLABS_ADMIN_PHONE)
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
    assert.equal(url.searchParams.get("phone"), MEOWLABS_ADMIN_PHONE)
    assert.equal(url.searchParams.get("text"), "harga? a=b #promo 100%")
  })
})

describe("buildWhatsAppUrl2", () => {
  test("mengarah ke nomor admin kedua, bukan nomor utama", () => {
    const url = new URL(buildWhatsAppUrl2("Halo", "footer"))
    assert.equal(url.searchParams.get("phone"), MEOWLABS_ADMIN2_PHONE)
    assert.notEqual(MEOWLABS_ADMIN2_PHONE, MEOWLABS_ADMIN_PHONE)
    assert.equal(url.searchParams.get("text"), "Halo\n\n(dari: footer)")
  })
})

describe("nomor admin", () => {
  test("format internasional Indonesia tanpa tanda plus atau spasi", () => {
    for (const phone of [MEOWLABS_ADMIN_PHONE, MEOWLABS_ADMIN2_PHONE]) {
      assert.match(phone, /^62\d{9,13}$/)
    }
  })
})
