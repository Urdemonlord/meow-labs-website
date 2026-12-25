import fs from "fs"
import path from "path"
import { generateGeminiResponse } from "./gemini-helper"
import type { Locale } from "./ui-copy"

let cachedKnowledgeBase: string | null = null

function getKnowledgeBase(): string {
  if (cachedKnowledgeBase) return cachedKnowledgeBase

  try {
    const filePath = path.join(process.cwd(), "knowledge.md")
    cachedKnowledgeBase = fs.readFileSync(filePath, "utf8")
    return cachedKnowledgeBase
  } catch (error) {
    console.error("Error reading knowledge.md:", error)
    return ""
  }
}

export async function generateResponse(query: string, locale: Locale = "id"): Promise<string> {
  try {
    const normalizedQuery = query.toLowerCase().trim()

    if (isGreeting(normalizedQuery)) {
      return locale === "en"
        ? "Hello, welcome to Meow Labs. I can help with services, pricing, portfolio, and project timeline. Send your question anytime."
        : "Halo, selamat datang di Meow Labs. Saya siap bantu soal layanan, harga, portfolio, dan timeline project. Silakan kirim pertanyaan Anda."
    }

    const knowledgeContent = getKnowledgeBase()
    if (knowledgeContent) {
      return await generateGeminiResponse(query, [knowledgeContent], locale)
    }

    return await generateGeminiResponse(query, [""], locale)
  } catch (error) {
    console.error("Error generating response:", error)

    return locale === "en"
      ? "The AI assistant is temporarily unavailable. Please contact our team via WhatsApp +62 895-3862-88683 or email admin@meowlabs.id."
      : "Sistem AI sedang offline untuk sementara. Silakan hubungi tim kami via WhatsApp +62 895-3862-88683 atau email admin@meowlabs.id."
  }
}

export function isGreeting(query: string): boolean {
  const greetings = [
    "hai",
    "halo",
    "hi",
    "hello",
    "hey",
    "selamat pagi",
    "selamat siang",
    "selamat sore",
    "selamat malam",
    "assalamualaikum",
    "salam",
    "permisi",
  ]

  return greetings.some((greeting) => query.startsWith(greeting))
}
