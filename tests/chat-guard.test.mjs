import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { describe, test } from "node:test"

import { clientIp, originAllowed, reserveChatBudget } from "../lib/chat-guard.ts"

describe("clientIp", () => {
  test("titipan klien di entri pertama tidak dipakai", () => {
    const h = new Headers({ "x-forwarded-for": "1.2.3.4, 203.0.113.9, 172.16.0.1" })
    assert.equal(clientIp(h), "203.0.113.9")
  })
  test("rotasi titipan tidak memutar bucket", () => {
    const a = clientIp(new Headers({ "x-forwarded-for": "9.9.9.1, 203.0.113.9, 172.16.0.1" }))
    const b = clientIp(new Headers({ "x-forwarded-for": "9.9.9.2, 203.0.113.9, 172.16.0.1" }))
    assert.equal(a, b)
  })
})

describe("originAllowed", () => {
  test("origin asing ditolak, origin sendiri lolos", () => {
    const asing = new Request("https://meowlabs.id/api/chat", { headers: { origin: "https://jahat.example" } })
    const sendiri = new Request("https://meowlabs.id/api/chat", { headers: { origin: "https://meowlabs.id" } })
    assert.equal(originAllowed(asing), false)
    assert.equal(originAllowed(sendiri), true)
  })
  test("di belakang proxy nginx origin publik lolos lewat header host", () => {
    const req = new Request("http://127.0.0.1:3120/api/chat", {
      headers: { origin: "https://meowlabs.id", host: "meowlabs.id" },
    })
    assert.equal(originAllowed(req), true)
    const asing = new Request("http://127.0.0.1:3120/api/chat", {
      headers: { origin: "https://jahat.example", host: "meowlabs.id" },
    })
    assert.equal(originAllowed(asing), false)
  })
})

describe("reserveChatBudget", () => {
  test("budget habis ditolak dan persisten", () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "budget-")), "b.json")
    assert.equal(reserveChatBudget(file, 2), true)
    assert.equal(reserveChatBudget(file, 2), true)
    assert.equal(reserveChatBudget(file, 2), false)
  })
  test("file rusak gagal tertutup", () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "budget-")), "b.json")
    fs.writeFileSync(file, "bukan json")
    assert.equal(reserveChatBudget(file, 10), false)
  })
})
