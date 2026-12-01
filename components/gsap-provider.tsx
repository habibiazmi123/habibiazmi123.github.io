"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function GsapProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const motion = gsap.matchMedia()
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.75 } })
      intro
        .from("[data-hero-copy]", {
          y: 26,
          opacity: 0.38,
          stagger: 0.075,
          clearProps: "transform,opacity",
        })
        .from("[data-hero-project]", {
          y: 44,
          scale: 0.96,
          opacity: 0.48,
          clearProps: "transform,opacity",
        }, 0.13)
        .fromTo(
          "[data-hero-visual]",
          { clipPath: "inset(0% 0% 24% 0% round 8px)" },
          { clipPath: "inset(0% 0% 0% 0% round 8px)", clearProps: "clipPath" },
          0.25,
        )

      const featured = document.querySelector("[data-featured-intro]")
      if (featured) {
        gsap.from(featured.children, {
          y: 34,
          opacity: 0.38,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: featured, start: "top 88%", once: true },
        })
      }

      gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
        const group = el.dataset.animate === "group"
        gsap.from(group ? el.children : el, {
          opacity: 0.48,
          y: 24,
          duration: 0.65,
          stagger: group ? { each: 0.07, from: "start" } : 0,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        })
      })

      const track = document.querySelector<HTMLElement>("[data-timeline-track]")
      if (track) {
        gsap.from(track, {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: track, start: "top 70%", end: "bottom 58%", scrub: true },
        })
      }
    })
    return () => motion.revert()
  }, [])

  return <>{children}</>
}
