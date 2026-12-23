"use client"

import { useEffect, useRef } from "react"

// Angka menghitung naik sekali saat pertama terlihat. Nilai akhir dirender
// dari server, jadi tanpa JavaScript atau dengan prefers-reduced-motion
// angka yang tampil tetap nilai aslinya. Lebar dikunci 2ch tabular supaya
// teks di sebelahnya tidak bergeser selama menghitung.
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 900
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          el.textContent = String(Math.round(value * eased))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span aria-label={String(value)} className="inline-block w-[2ch] text-right tabular-nums">
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </span>
  )
}
