"use client"

import { useEffect, useRef } from "react"

// Angka menghitung naik sekali saat pertama terlihat. Nilai akhir dirender
// dari server, jadi tanpa JavaScript atau dengan prefers-reduced-motion
// angka yang tampil tetap nilai aslinya. Lebar dikunci selebar nilai akhir
// tabular supaya teks di sebelahnya tidak bergeser selama menghitung.
// Kalau elemen sudah terlihat saat halaman dimuat, animasi dilewati supaya
// angka server tidak melompat turun. Kalau masih di bawah layar, angka
// diset ke 0 sebelum terlihat, lalu menghitung naik saat masuk layar.
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.textContent = "0"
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
    <span
      role="img"
      aria-label={String(value)}
      style={{ width: `${String(value).length}ch` }}
      className="inline-block text-right tabular-nums"
    >
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </span>
  )
}
