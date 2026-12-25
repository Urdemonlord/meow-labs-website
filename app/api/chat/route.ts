import { NextRequest, NextResponse } from "next/server"
import { generateResponse } from "@/lib/chat-helper"
import { clientIp, originAllowed, readJsonCapped, reserveChatBudget } from "@/lib/chat-guard"
import { isGreeting } from "@/lib/chat-helper"
import {
  checkRateLimit,
  detectPromptInjection,
  sanitizeChatMessage,
  sanitizeGeneratedText,
} from "@/lib/security-utils"

type Locale = "id" | "en"

const RATE_LIMIT = 30
const RATE_WINDOW = 15 * 60 * 1000

export async function POST(request: NextRequest) {
  try {
    if (!originAllowed(request)) {
      return NextResponse.json({ success: false, message: "Origin tidak diizinkan" }, { status: 403 })
    }
    const contentType = request.headers.get("content-type") || ""
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ success: false, message: "Content-Type wajib application/json" }, { status: 415 })
    }
    const ip = clientIp(request.headers)

    const rateLimit = checkRateLimit(`chat:${ip}`, RATE_LIMIT, RATE_WINDOW)

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
          retryAfter: Math.ceil((rateLimit.resetTime - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": RATE_LIMIT.toString(),
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimit.resetTime.toString(),
            "Retry-After": Math.ceil((rateLimit.resetTime - Date.now()) / 1000).toString(),
          },
        }
      )
    }

    let body: { message?: string; locale?: Locale }
    try {
      body = (await readJsonCapped(request, 10000)) as { message?: string; locale?: Locale }
    } catch {
      return NextResponse.json(
        { success: false, message: "Request tidak valid atau terlalu besar" },
        { status: 413 }
      )
    }
    const sanitizedMessage = sanitizeChatMessage(body.message ?? "")
    const locale: Locale = body.locale === "en" ? "en" : "id"

    if (!sanitizedMessage) {
      return NextResponse.json(
        { success: false, message: "Invalid message format or content" },
        { status: 400 }
      )
    }

    const injectionCheck = detectPromptInjection(sanitizedMessage)
    if (injectionCheck.blocked) {
      return NextResponse.json(
        {
          success: false,
          message:
            locale === "en"
              ? "This request cannot be processed because it violates the security policy."
              : "Permintaan tidak dapat diproses karena melanggar kebijakan keamanan.",
        },
        { status: 400 }
      )
    }

    if (!isGreeting(sanitizedMessage.toLowerCase().trim()) && !reserveChatBudget()) {
      return NextResponse.json(
        {
          success: false,
          message:
            locale === "en"
              ? "The assistant has reached today's limit. Please contact our team via WhatsApp."
              : "Asisten sudah mencapai batas hari ini. Silakan hubungi tim kami via WhatsApp.",
        },
        { status: 429 }
      )
    }

    const response = await generateResponse(sanitizedMessage, locale)
    const cleanResponse = sanitizeGeneratedText(response)

    return NextResponse.json(
      { success: true, message: cleanResponse },
      {
        headers: {
          "X-RateLimit-Limit": RATE_LIMIT.toString(),
          "X-RateLimit-Remaining": rateLimit.remaining.toString(),
          "X-RateLimit-Reset": rateLimit.resetTime.toString(),
        },
      }
    )
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Maaf, terjadi kesalahan saat memproses pesan Anda. Silakan coba lagi nanti.",
      },
      { status: 500 }
    )
  }
}
