/**
 * Security utilities for input validation and sanitization
 * Prevents XSS, SQL Injection, and other attacks
 */

// 1. HTML escaping untuk prevent XSS
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

// 2. Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(email) && email.length <= 254
}

// 3. Validate phone number (Indonesia format)
export function isValidPhone(phone: string): boolean {
  // Format: 08xx-xxxx-xxxx atau +62xxx
  const phoneRegex = /^(\+?62|0)[0-9]{9,13}$/
  return phoneRegex.test(phone.replace(/[\s-]/g, ''))
}

// 4. Sanitize string input - remove dangerous characters
export function sanitizeString(input: string, maxLength: number = 1000): string {
  if (!input || typeof input !== 'string') return ''
  
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
}

// 5. Validate URL
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return ['http:', 'https:'].includes(parsed.protocol)
  } catch {
    return false
  }
}

// 6. Sanitize URL - only allow safe protocols
export function sanitizeUrl(url: string): string | null {
  if (!url) return null
  
  try {
    const parsed = new URL(url)
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null
    }
    return parsed.toString()
  } catch {
    return null
  }
}

// 7. Rate limiting helper
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 100,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now()
  if (rateLimitMap.size > 10000) {
    for (const [key, value] of rateLimitMap) {
      if (now > value.resetTime) rateLimitMap.delete(key)
    }
  }
  const record = rateLimitMap.get(identifier)

  if (!record || now > record.resetTime) {
    // Reset or create new record
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + windowMs,
    })
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs }
  }

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime }
  }

  record.count++
  return { allowed: true, remaining: maxRequests - record.count, resetTime: record.resetTime }
}

// 8. Validate and sanitize chat message

// Skema javascript: dan vbscript: bisa disamarkan dengan entity numerik
// per huruf (&#106;avascript:, java&#115;cript:, &#x6a;avascript:) atau
// tab/baris baru di tengah kata, karena browser men-decode entity di nilai
// atribut dan membuang tab/baris baru dari URL. Pola ini mencocokkan tiap
// huruf sebagai huruf biasa atau entity desimal/heksadesimalnya.
const polaHurufSkema = (huruf: string) => {
  const kode = huruf.charCodeAt(0)
  return `(?:${huruf}|&#0*${kode};?|&#x0*${kode.toString(16)};?)`
}
const polaPemisahSkema =
  '(?:[\\t\\n\\r]|&#0*(?:9|10|13);?|&#x0*(?:9|a|d);?|&Tab;|&NewLine;)*'
const polaSkemaBerbahaya = new RegExp(
  ['javascript', 'vbscript']
    .map(
      (skema) =>
        [...skema].map(polaHurufSkema).join(polaPemisahSkema) +
        polaPemisahSkema +
        '(?::|&#0*58;?|&#x0*3a;?|&colon;)',
    )
    .join('|'),
  'gi',
)

// Isi tag: atribut berkuot boleh mengandung tanda > tanpa menutup tag.
const polaIsiTag = String.raw`(?:[^>"']|"[^"]*"|'[^']*')*`
// Elemen yang isinya ikut dibuang: script dan kawan-kawannya bisa
// menjalankan kode atau memuat konten luar (svg/math lewat event handler
// dan tautan di dalamnya).
const polaElemenBerbahaya = new RegExp(
  `<(script|iframe|svg|math|style|object|noscript|template)\\b${polaIsiTag}>[\\s\\S]*?<\\/\\1\\s*>` +
    `|<(?:script|iframe|svg|math|style|object|noscript|template)\\b${polaIsiTag}\\/>` +
    // Tag pembuka tanpa penutup: buang tagnya saja, teks sesudahnya tetap
    // pesan pengguna dan tidak lagi berada di dalam elemen berbahaya.
    `|<(?:script|iframe|svg|math|style|object|noscript|template)\\b${polaIsiTag}>` +
    `|<\\/(?:script|iframe|svg|math|style|object|noscript|template)\\s*>` +
    `|<\\/?(?:embed|base|link|meta)\\b${polaIsiTag}>`,
  'gi',
)
// Atribut event handler beserta nilainya, berkuot atau tidak.
const polaEventHandler = /[\s/]on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi

export function sanitizeChatMessage(message: string): string | null {
  if (!message || typeof message !== 'string') return null

  const sanitized = message.trim()

  // Check length
  if (sanitized.length === 0 || sanitized.length > 2000) return null

  // Remove dangerous content
  return sanitized
    .replace(polaElemenBerbahaya, '')
    .replace(polaSkemaBerbahaya, '')
    .replace(polaEventHandler, '')
}

type PromptInjectionCheck = {
  blocked: boolean
  reason?: string
}

const promptInjectionPatterns: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /(ignore|lupakan).{0,30}(previous|sebelumnya).{0,30}(instruction|instruksi)/i,
    reason: "override_instructions",
  },
  {
    pattern: /(reveal|show|bocorkan|tampilkan).{0,30}(system prompt|prompt sistem|developer message|instruksi sistem)/i,
    reason: "prompt_exfiltration",
  },
  {
    pattern: /\b(jailbreak|do anything now|dan mode|developer mode|god mode)\b/i,
    reason: "jailbreak_attempt",
  },
  {
    pattern: /(act as|berpura-pura sebagai|pretend to be).{0,30}(system|developer|admin)/i,
    reason: "role_hijacking",
  },
  {
    pattern: /(<\s*system\s*>|<\s*developer\s*>|BEGIN\s+SYSTEM\s+PROMPT|END\s+SYSTEM\s+PROMPT)/i,
    reason: "prompt_control_tokens",
  },
]

export function detectPromptInjection(message: string): PromptInjectionCheck {
  if (!message || typeof message !== "string") {
    return { blocked: false }
  }

  const normalized = message.trim()
  if (!normalized) {
    return { blocked: false }
  }

  for (const entry of promptInjectionPatterns) {
    if (entry.pattern.test(normalized)) {
      return { blocked: true, reason: entry.reason }
    }
  }

  return { blocked: false }
}

// 8b. Normalize LLM output so UI text stays plain and readable.
export function sanitizeGeneratedText(text: string): string {
  if (!text || typeof text !== "string") return ""

  return text
    .replace(/[*]+/g, "")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\r\n?/g, "\n")
    // Runtuhkan spasi/tab berlebih di dalam baris saja. Pemisah paragraf
    // (\n\n) dipertahankan: UI chat merender dengan whitespace-pre-line
    // dan whitespace-pre-wrap, jadi paragraf memang tampil terpisah.
    .replace(/[^\S\n]+/g, " ")
    .replace(/ \n/g, "\n")
    .replace(/\n /g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

// 9. Generate secure random token
export function generateSecureToken(length: number = 32): string {
  const array = new Uint8Array(length)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(array)
  } else {
    // Fallback for Node.js
    const { randomBytes } = require('crypto')
    const buffer = randomBytes(length)
    for (let i = 0; i < length; i++) {
      array[i] = buffer[i]
    }
  }
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

// 10. Validate file path (prevent path traversal)
export function isValidFilePath(filePath: string): boolean {
  // Prevent path traversal attacks
  const normalized = filePath.replace(/\\/g, '/')
  if (normalized.includes('../') || normalized.includes('..\\')) {
    return false
  }
  
  // Only allow alphanumeric, dash, underscore, dot
  const filenameRegex = /^[a-zA-Z0-9._-]+$/
  const filename = normalized.split('/').pop() || ''
  
  return filenameRegex.test(filename)
}

// 11. Content Type validation
export function isValidContentType(contentType: string, allowedTypes: string[]): boolean {
  return allowedTypes.some(type => contentType.toLowerCase().includes(type.toLowerCase()))
}

// 12. SQL Injection prevention - parameterized query helper
export function escapeSQL(value: any): string {
  if (value === null || value === undefined) return 'NULL'
  if (typeof value === 'number') return value.toString()
  if (typeof value === 'boolean') return value ? '1' : '0'
  
  // Escape string
  return "'" + value.toString().replace(/'/g, "''") + "'"
}

// 13. Validate API key format
export function isValidApiKey(apiKey: string): boolean {
  // Check if API key matches expected format
  if (!apiKey || typeof apiKey !== 'string') return false
  
  // Example: Check length and character set
  return apiKey.length >= 32 && /^[A-Za-z0-9_-]+$/.test(apiKey)
}

// 14. IP address validation
export function isValidIP(ip: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/
  const ipv6Regex = /^([0-9a-fA-F]{0,4}:){7}[0-9a-fA-F]{0,4}$/
  
  return ipv4Regex.test(ip) || ipv6Regex.test(ip)
}

// 15. Clean object - remove sensitive fields
export function sanitizeObject<T extends Record<string, any>>(
  obj: T,
  sensitiveFields: string[] = ['password', 'token', 'secret', 'apiKey', 'api_key']
): Partial<T> {
  const cleaned: any = {}
  
  for (const [key, value] of Object.entries(obj)) {
    if (!sensitiveFields.includes(key)) {
      cleaned[key] = value
    }
  }
  
  return cleaned
}

// 16. Validate JSON input
export function isValidJSON(str: string): boolean {
  try {
    JSON.parse(str)
    return true
  } catch {
    return false
  }
}

// 17. Hash sensitive data (for logging)
export function hashSensitiveData(data: string): string {
  if (!data || data.length < 4) return '****'
  return data.substring(0, 2) + '****' + data.substring(data.length - 2)
}

export const SecurityUtils = {
  escapeHtml,
  isValidEmail,
  isValidPhone,
  sanitizeString,
  isValidUrl,
  sanitizeUrl,
  checkRateLimit,
  sanitizeChatMessage,
  detectPromptInjection,
  sanitizeGeneratedText,
  generateSecureToken,
  isValidFilePath,
  isValidContentType,
  escapeSQL,
  isValidApiKey,
  isValidIP,
  sanitizeObject,
  isValidJSON,
  hashSensitiveData,
}

