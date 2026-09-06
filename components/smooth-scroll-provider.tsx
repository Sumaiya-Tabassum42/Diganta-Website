"use client"

import Lenis from "lenis"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { type ReactNode, useEffect } from "react"

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduceMotion) return

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.85,
      touchMultiplier: 1,
    })

    lenis.on("scroll", ScrollTrigger.update)

    let frame = 0

    function raf(time: number) {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }

    frame = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return children
}
