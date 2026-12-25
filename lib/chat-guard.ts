import fs from "fs"
import path from "path"

// IP klien di belakang Cloudflare dan nginx append: rantai XFF adalah
// titipan klien, IP asli dari Cloudflare, lalu edge. Entri kedua dari
// belakang adalah IP asli. Entri pertama bisa dipalsukan siapa pun.
export function clientIp(headers: Headers): string {
  const cf = headers.get("cf-connecting-ip")?.trim()
  if (cf) return cf
  const xff = headers.get("x-forwarded-for")
  if (xff) {
    const parts = xff.split(",").map((p) => p.trim()).filter(Boolean)
    if (parts.length >= 2) return parts[parts.length - 2]
    if (parts.length === 1) return parts[0]
  }
  return headers.get("x-real-ip")?.trim() || "unknown"
}

export function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin")
  if (!origin) return true
  try {
    const originHost = new URL(origin).host
    const allowed = new Set<string>([new URL(request.url).host])
    for (const name of ["host"]) {
      const value = request.headers.get(name)?.split(",")[0]?.trim()
      if (value) allowed.add(value)
    }
    return allowed.has(originHost)
  } catch {
    return false
  }
}

export async function readJsonCapped(request: Request, maxBytes: number): Promise<unknown> {
  const reader = request.body?.getReader()
  if (!reader) throw new Error("body kosong")
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > maxBytes) {
      await reader.cancel()
      throw new Error("body terlalu besar")
    }
    chunks.push(value)
  }
  const text = Buffer.concat(chunks).toString("utf8")
  return JSON.parse(text)
}

// Budget global harian panggilan model. Persisten di file, tulis atomik,
// file rusak gagal tertutup. Pola sama DeepClone dan Gladi.
type BudgetState = { tanggal: string; terpakai: number }

function budgetFile(): string {
  return process.env.MEOWLABS_CHAT_BUDGET_FILE || path.join(process.cwd(), ".chat-budget.json")
}

function budgetLimit(): number {
  const raw = Number.parseInt(process.env.MEOWLABS_CHAT_BUDGET_HARIAN || "500", 10)
  return Number.isFinite(raw) && raw > 0 ? raw : 500
}

function todayJakarta(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date())
}

export function reserveChatBudget(file: string = budgetFile(), limit: number = budgetLimit()): boolean {
  const today = todayJakarta()
  let state: BudgetState = { tanggal: today, terpakai: 0 }
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8")) as BudgetState
    if (parsed.tanggal === today && Number.isFinite(parsed.terpakai)) state = parsed
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") return false
  }
  if (state.terpakai >= limit) return false
  state.terpakai += 1
  try {
    const tmp = `${file}.tmp`
    fs.writeFileSync(tmp, JSON.stringify(state))
    fs.renameSync(tmp, file)
  } catch {
    return false
  }
  return true
}
