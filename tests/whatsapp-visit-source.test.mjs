import assert from "node:assert/strict"
import { beforeEach, describe, test } from "node:test"

import {
  applyVisitSource,
  isWhatsAppHref,
  rememberVisitSource,
} from "../lib/whatsapp-visit-source.ts"

// Atribusi lead: kanal asal pengunjung (utm_source/ref) ditempel ke pesan
// WhatsApp. Modul ini hanya menyentuh window di dalam fungsi, jadi window
// palsu cukup dipasang sebelum tiap tes.

function pasangWindow(search = "") {
  const store = new Map()
  globalThis.window = {
    location: { search },
    sessionStorage: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
    },
  }
  return store
}

function teksDari(href) {
  return new URL(href).searchParams.get("text")
}

const tautan = (text) =>
  `https://api.whatsapp.com/send?phone=62895386288683&text=${encodeURIComponent(text)}`

beforeEach(() => {
  pasangWindow()
})

describe("isWhatsAppHref", () => {
  test("mengenali api.whatsapp.com dan wa.me, menolak yang lain", () => {
    assert.equal(isWhatsAppHref("https://api.whatsapp.com/send?phone=628"), true)
    assert.equal(isWhatsAppHref("https://wa.me/62895386288683"), true)
    assert.equal(isWhatsAppHref("https://meowlabs.id/produk"), false)
    assert.equal(isWhatsAppHref("http://api.whatsapp.com/send?phone=628"), false)
    assert.equal(isWhatsAppHref("https://api.whatsapp.com.evil.example/send"), false)
  })
})

describe("rememberVisitSource", () => {
  test("menyimpan utm_source yang sudah dibersihkan", () => {
    const store = pasangWindow("?utm_source=Google%20Bisnis!")
    rememberVisitSource()
    assert.equal(store.get("ml_visit_source"), "googlebisnis")
  })

  test("ref dipakai bila utm_source tidak ada", () => {
    const store = pasangWindow("?ref=instagram")
    rememberVisitSource()
    assert.equal(store.get("ml_visit_source"), "instagram")
  })

  test("sentuhan pertama menang, kunjungan berikutnya tidak menimpa", () => {
    const store = pasangWindow("?utm_source=google")
    rememberVisitSource()
    globalThis.window.location.search = "?utm_source=instagram"
    rememberVisitSource()
    assert.equal(store.get("ml_visit_source"), "google")
  })

  test("tanpa parameter asal, tidak ada yang disimpan", () => {
    const store = pasangWindow("?halaman=produk")
    rememberVisitSource()
    assert.equal(store.size, 0)
  })
})

describe("applyVisitSource", () => {
  test("tanpa kanal tersimpan, tautan tidak berubah", () => {
    const href = tautan("Halo")
    assert.equal(applyVisitSource(href), href)
  })

  test("menempel label via di akhir pesan", () => {
    pasangWindow("?utm_source=instagram")
    rememberVisitSource()
    assert.equal(teksDari(applyVisitSource(tautan("Halo"))), "Halo\n\n(via instagram)")
  })

  test("menggabung ke label dari yang sudah ada", () => {
    pasangWindow("?utm_source=google")
    rememberVisitSource()
    assert.equal(
      teksDari(applyVisitSource(tautan("Halo\n\n(dari: halaman produk)"))),
      "Halo\n\n(dari: halaman produk \u00b7 via google)",
    )
  })

  test("tidak menempel dua kali", () => {
    pasangWindow("?utm_source=google")
    rememberVisitSource()
    const sekali = applyVisitSource(tautan("Halo\n\n(dari: beranda)"))
    assert.equal(applyVisitSource(sekali), sekali)
  })

  test("tautan bukan WhatsApp dan tautan tanpa pesan tidak disentuh", () => {
    pasangWindow("?utm_source=google")
    rememberVisitSource()
    assert.equal(
      applyVisitSource("https://meowlabs.id/produk?text=Halo"),
      "https://meowlabs.id/produk?text=Halo",
    )
    const polos = "https://wa.me/62895386288683"
    assert.equal(applyVisitSource(polos), polos)
  })
})
