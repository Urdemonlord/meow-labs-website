import assert from "node:assert/strict"
import { describe, test } from "node:test"

import { cn } from "../lib/utils.ts"

describe("cn", () => {
  test("menggabungkan class biasa", () => {
    assert.equal(cn("flex", "items-center"), "flex items-center")
  })

  test("konflik Tailwind: class terakhir menang", () => {
    assert.equal(cn("px-2", "px-4"), "px-4")
    assert.equal(cn("text-sm text-red-500", "text-lg"), "text-red-500 text-lg")
  })

  test("nilai falsy dibuang, kondisi objek dan array didukung", () => {
    assert.equal(cn("flex", false, null, undefined, ""), "flex")
    assert.equal(cn("flex", { hidden: false, "gap-2": true }), "flex gap-2")
    assert.equal(cn(["flex", "gap-2"], "p-4"), "flex gap-2 p-4")
  })

  test("tanpa argumen menghasilkan string kosong", () => {
    assert.equal(cn(), "")
  })
})
