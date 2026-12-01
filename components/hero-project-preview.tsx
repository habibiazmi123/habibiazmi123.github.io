"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { leapsyProject } from "@/lib/portfolio"

export function HeroProjectPreview() {
  const previewRef = useRef<HTMLElement>(null)
  const imageFrameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const preview = previewRef.current
    const imageFrame = imageFrameRef.current
    if (!preview || !imageFrame) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()

    motion.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      let active = true
      let cleanup: (() => void) | undefined

      void import("three").then(({ Euler, Matrix4 }) => {
        if (!active) return

        const angles = new Euler()
        const matrix = new Matrix4()
        const pointer = { x: 0, y: 0 }
        let progress = 0

        const render = () => {
          angles.set(pointer.x + progress * 0.06, pointer.y, 0)
          matrix.makeRotationFromEuler(angles)
          imageFrame.style.transform = `matrix3d(${matrix.elements.join(",")})`
        }
        const tiltX = gsap.quickTo(pointer, "x", { duration: 0.25, onUpdate: render })
        const tiltY = gsap.quickTo(pointer, "y", { duration: 0.25, onUpdate: render })
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return
          const bounds = preview.getBoundingClientRect()
          tiltX((0.5 - (event.clientY - bounds.top) / bounds.height) * 0.14)
          tiltY(((event.clientX - bounds.left) / bounds.width - 0.5) * 0.14)
        }
        const reset = () => {
          tiltX(0)
          tiltY(0)
        }
        const scroll = ScrollTrigger.create({
          trigger: preview,
          start: "clamp(center 65%)",
          end: "bottom top",
          onUpdate: (self) => {
            progress = self.progress
            render()
          },
        })

        preview.addEventListener("pointermove", move)
        preview.addEventListener("pointerleave", reset)
        cleanup = () => {
          preview.removeEventListener("pointermove", move)
          preview.removeEventListener("pointerleave", reset)
          gsap.killTweensOf(pointer)
          scroll.kill()
          imageFrame.style.removeProperty("transform")
        }
      }).catch(() => {
        // The screenshot is usable without the optional 3D effect.
      })

      return () => {
        active = false
        cleanup?.()
      }
    })

    return () => motion.revert()
  }, [])

  return (
    <figure ref={previewRef} className="[perspective:850px]" data-hero-visual>
      <div ref={imageFrameRef} className="overflow-hidden rounded-lg border border-foreground/25 bg-white">
        <Image
          src={leapsyProject.image}
          alt="Leapsy admin dashboard showing the learner directory"
          width={2878}
          height={1388}
          sizes="(max-width: 1024px) 90vw, 520px"
          className="h-auto w-full"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">Screenshot of the Leapsy admin dashboard</figcaption>
    </figure>
  )
}
