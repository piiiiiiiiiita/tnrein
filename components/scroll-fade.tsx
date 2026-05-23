"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const SELECTOR = "main section, footer"
const FADE_WINDOW = 0.5 // 0.5 = 50% of viewport height

export function ScrollFade() {
  const pathname = usePathname()

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR),
    )

    const applyProgress = (element: HTMLElement, progress: number) => {
      element.dataset.scrollTarget = "true"
      element.style.setProperty("--scroll-fade-progress", progress.toFixed(3))
    }

    if (reduceMotion) {
      elements.forEach((element) => {
        applyProgress(element, 1)
      })
      document.documentElement.dataset.scrollFade = "ready"
      return
    }

    let frame = 0
    let ready = false

    const update = () => {
      frame = 0
      const viewportHeight = window.innerHeight
      const fadeWindow = viewportHeight * FADE_WINDOW

      elements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const visibleHeight =
          Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
        const denominator = Math.min(rect.height, fadeWindow)
        const progress =
          denominator > 0
            ? Math.max(0, Math.min(1, visibleHeight / denominator))
            : 0

        applyProgress(element, progress)
      })

      if (!ready) {
        document.documentElement.dataset.scrollFade = "ready"
        ready = true
      }
    }

    const requestUpdate = () => {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(update)
    }

    requestUpdate()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate)

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame)
      }
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
    }
  }, [pathname])

  return null
}
