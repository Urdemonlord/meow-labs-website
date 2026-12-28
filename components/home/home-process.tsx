import { ProcessFigure } from "./process-figure"

const steps = [
  { title: "Diskusi", body: "Masalah dan batasan dulu, teknologi belakangan." },
  { title: "Perancangan", body: "Scope dan desain yang paling masuk akal." },
  { title: "Pengembangan", body: "Dibangun bertahap, progres bisa Anda uji." },
  { title: "Peluncuran", body: "Deploy, dievaluasi di alur kerja nyata." },
]

// Warna chip nomor: teks dipilih per latar supaya kontras lolos WCAG AA.
// Langkah keempat pakai paper-light, bukan ink seperti di layanan, karena
// latar section ini gelap dan chip ink jadi tidak kelihatan.
const stepChipStyles = [
  { bg: "bg-vermilion", text: "text-ink" },
  { bg: "bg-cobalt", text: "text-paper-light" },
  { bg: "bg-forest", text: "text-paper-light" },
  { bg: "bg-paper-light", text: "text-ink" },
]

export function HomeProcess() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-surface text-paper-light">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="ml-container ml-section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[0.98]">Empat tahap, jelas.</h2>
          <p className="mt-6 max-w-sm text-pretty leading-relaxed text-paper-light/80">
            Anda tahu proyek sedang di tahap apa, setiap saat.
          </p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-[4px] bg-paper-light/20 sm:grid-cols-2 lg:col-span-8">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-dark-surface/85 p-6 backdrop-blur-[2px] sm:p-8">
              <span
                className={`ml-label inline-flex w-fit rounded-[2px] px-2 py-1 ${stepChipStyles[index % 4].bg} ${stepChipStyles[index % 4].text}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
              <p className="mt-2 text-pretty leading-relaxed text-paper-light/80">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-10 lg:col-start-2">
          <ProcessFigure />
        </div>
      </div>
    </section>
  )
}
