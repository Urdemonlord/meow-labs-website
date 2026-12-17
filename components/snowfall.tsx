"use client"

import { useEffect, useRef } from "react"

// Salju musiman Desember. Mati sendiri di luar 1 Des sampai 6 Jan,
// mati untuk prefers-reduced-motion, berhenti saat tab tidak terlihat.
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const now = new Date()
    const month = now.getMonth()
    const day = now.getDate()
    const inSeason = month === 11 || (month === 0 && day <= 6)
    if (!inSeason) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let raf = 0
    let running = true

    type Flake = {
      x: number
      y: number
      r: number
      speed: number
      drift: number
      phase: number
      alpha: number
      light: boolean
    }
    let flakes: Flake[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(90, Math.round(width / 14))
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.4,
        speed: 0.35 + Math.random() * 0.85,
        drift: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.45,
        light: Math.random() > 0.45,
      }))
    }

    let t = 0
    const tick = () => {
      if (!running) return
      t += 0.008
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        f.y += f.speed
        f.x += Math.sin(t * 2 + f.phase) * f.drift * 0.35
        if (f.y > height + 6) {
          f.y = -6
          f.x = Math.random() * width
        }
        if (f.x > width + 6) f.x = -6
        if (f.x < -6) f.x = width + 6
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = f.light
          ? `rgba(255, 255, 255, ${f.alpha})`
          : `rgba(125, 145, 165, ${f.alpha * 0.75})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  )
}
