import Image from "next/image"

interface BrandLogoProps {
  // "ink" untuk latar terang (paper), "paper" untuk latar gelap.
  tone?: "ink" | "paper"
  size?: number
  className?: string
  // Hanya untuk logo di atas lipatan (navigasi); logo footer dimuat biasa.
  preload?: boolean
}

// Logo MeowLabs: tanda kucing melingkar + wordmark huruf kecil (Inter medium).
// Tanda diambil dari file logo resmi; jangan digambar ulang atau diubah bentuknya.
// Musiman Des 2026: varian Santa. Balikkan ke meowlabs-mark-ink/paper sesudah 6 Jan.
export function BrandLogo({ tone = "ink", size = 32, className = "", preload = false }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${tone === "ink" ? "text-ink" : "text-paper-light"} ${className}`}>
      <Image
        src={tone === "ink" ? "/brand/meowlabs-mark-santa-ink.webp" : "/brand/meowlabs-mark-santa-paper.webp"}
        alt=""
        width={size}
        height={size}
        preload={preload}
      />
      <span className="font-display font-semibold tracking-[-0.02em]" style={{ fontSize: size * 0.72 }}>
        meowlabs
      </span>
    </span>
  )
}
