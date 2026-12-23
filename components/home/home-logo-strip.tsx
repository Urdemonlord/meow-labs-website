import Image from "next/image"
import { clientLogos } from "@/lib/client-logos"

// Strip logo klien tepat di bawah hero: bukti kepercayaan yang langsung
// terlihat sebelum pengunjung menggulir lebih jauh. mix-blend-multiply
// menyamarkan latar putih pada beberapa file logo.
// Logo berjalan pelan satu arah (marquee di globals.css), berhenti saat
// hover, fokus, atau disentuh, dan diam total untuk prefers-reduced-motion.
// Daftar kedua hanya salinan visual untuk loop, disembunyikan dari pembaca
// layar dan dari tampilan reduced-motion.
function LogoList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined} className={`ml-marquee-list flex shrink-0 items-center ${duplicate ? "ml-marquee-dup" : ""}`}>
      {clientLogos.map((client) => (
        <li key={client.name} className="flex h-10 w-32 shrink-0 items-center justify-center px-3 sm:w-36">
          <Image
            src={client.url}
            alt={duplicate ? "" : client.name}
            width={120}
            height={60}
            loading="lazy"
            className="max-h-10 w-auto max-w-full object-contain opacity-70 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  )
}

export function HomeLogoStrip() {
  return (
    <section aria-labelledby="logo-strip-label" className="border-b border-rule border-t-4 border-t-vermilion bg-paper-light">
      <div className="ml-container flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-12">
        <p id="logo-strip-label" className="ml-label shrink-0 text-ink-muted">
          Dipercaya oleh
        </p>
        {/* Bisa difokus keyboard supaya marquee berhenti saat fokus di sini,
            sama seperti hover dan sentuh di globals.css. */}
        <div role="group" tabIndex={0} aria-label="Logo klien. Fokus di sini menjeda gerakan logo." className="ml-marquee min-w-0 flex-1 overflow-hidden">
          <div className="ml-marquee-track flex w-max">
            <LogoList />
            <LogoList duplicate />
          </div>
        </div>
      </div>
    </section>
  )
}
