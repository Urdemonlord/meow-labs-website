import { ArrowUpRight } from "lucide-react"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

// Blok pendiri tanpa foto, pilihan Arya 23 Desember 2026.
// Teks dari draf blok-pendiri-meowlabs-20261223.md.
export function HomeFounder() {
  return (
    <section className="bg-paper text-ink">
      <div className="ml-container ml-section grid gap-12 lg:grid-cols-12">
        <div className="ml-reveal lg:col-span-4">
          <p className="ml-eyebrow text-ink-muted">Pendiri</p>
          <p className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05]">Hasrinata Arya Afendi</p>
          <p className="mt-3 text-sm text-ink-muted">Pendiri Meow Labs</p>
        </div>
        <div className="ml-reveal lg:col-span-8">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.98]">
            Dibangun dan dipimpin langsung dari Semarang.
          </h2>
          <p className="mt-8 max-w-2xl text-pretty leading-relaxed text-ink-muted">
            Saya Arya. Sejak 2021 saya membangun perangkat lunak untuk bisnis dan institusi di Indonesia. Meow Labs
            adalah studio saya. Setiap proyek Anda bicara langsung dengan orang yang membangunnya, bukan dilempar ke tim
            lain. Sekarang kami sedang membangun Ordo, kasir untuk toko yang tetap jalan saat internet mati, dan
            mengujinya di toko sungguhan.
          </p>
          <a
            href={buildWhatsAppUrl("Halo Arya, saya ingin menceritakan kebutuhan saya.", "beranda, blok pendiri")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-[3px] bg-ink px-5 py-3.5 font-medium text-paper-light shadow-[4px_4px_0_var(--vermilion)] transition-colors hover:bg-ink/90"
          >
            Ceritakan kebutuhan Anda
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
