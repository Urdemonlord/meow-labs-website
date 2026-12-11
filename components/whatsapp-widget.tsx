"use client"

import { MessageCircle, X } from "lucide-react"
import { useEffect, useState } from "react"

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [showNotification, setShowNotification] = useState(true)

  const handleChatbotRedirect = (message: string) => {
    const event = new CustomEvent("open-floating-chat", { detail: { message } })
    window.dispatchEvent(event)
    setIsOpen(false)
  }

  const quickMessages = [
    {
      title: "Konsultasi Gratis",
      message: "Konsultasi gratis tentang pembuatan website",
    },
    {
      title: "Tanya Harga",
      message: "Informasi harga paket pembuatan website",
    },
    {
      title: "Timeline Project",
      message: "Informasi timeline pengerjaan website",
    },
    {
      title: "Custom Project",
      message: "Bantuan untuk website dengan fitur custom",
    },
  ]

  const colors = [
    "bg-sunk hover:bg-rule text-ink border-rule",
    "bg-sunk hover:bg-rule text-ink border-rule",
    "bg-sunk hover:bg-rule text-ink border-rule",
    "bg-sunk hover:bg-rule text-ink border-rule",
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen && (
        <div className="mb-4 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-rule bg-paper-light p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-cobalt" />
              <span className="font-semibold text-ink">Chatbot Meow Labs</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-ink-muted transition-colors hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mb-4 text-sm text-ink-muted">Halo! Pilih topik yang ingin Anda tanyakan:</p>

          <div className="space-y-2">
            {quickMessages.map((msg, index) => (
              <button
                key={msg.title}
                onClick={() => handleChatbotRedirect(msg.message)}
                className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${colors[index]}`}
              >
                {msg.title}
              </button>
            ))}
          </div>

          <div className="mt-3 border-t border-rule pt-3">
            <p className="text-center text-xs text-ink-muted">Chatbot Meow Labs Jawaban Instan</p>
          </div>
        </div>
      )}

      <div className="relative">
        <div className="absolute -top-10 right-0 whitespace-nowrap rounded-full bg-cobalt px-3 py-1 text-xs text-paper-light shadow-md">
          Chat dengan AI
          <div className="absolute -bottom-1 right-5 h-2 w-2 rotate-45 bg-cobalt" />
        </div>

        {showNotification && !isOpen && (
          <div className="absolute -left-16 -top-3 whitespace-nowrap rounded-full bg-cobalt px-3 py-1 text-xs text-paper-light shadow-lg">
            Chatbot Aktif
            <div className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-cobalt" />
          </div>
        )}

        <button
          onClick={() => {
            setIsOpen((current) => !current)
            setShowNotification(false)
          }}
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-paper-light bg-cobalt text-paper-light shadow-lg transition-all duration-300 hover:bg-cobalt hover:shadow-xl"
          aria-label="Chat AI Assistant"
        >
          {isOpen ? <X className="h-7 w-7" /> : <MessageCircle className="h-7 w-7" />}
        </button>

        {!isOpen && <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full border-2 border-paper-light bg-cobalt" />}
      </div>
    </div>
  )
}
