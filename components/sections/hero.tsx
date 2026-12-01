"use client"

import Image from "next/image"
import { ArrowRight, FileText } from "lucide-react"
import { leapsyProject, profile } from "@/lib/portfolio"
import { HeroProjectPreview } from "@/components/hero-project-preview"

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-32">
      <div className="grid items-center gap-8 pb-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pb-12">
        <div className="min-w-0">
          <div className="flex items-center gap-3" data-hero-copy>
            <Image
              src="/me.webp"
              alt=""
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-lg border border-foreground bg-coral object-cover object-[50%_20%]"
            />
            <div>
              <p className="text-sm font-bold">{profile.name}</p>
              <p className="text-xs text-muted-foreground">Full-stack engineer in Bandung</p>
            </div>
          </div>

          <h1
            className="mt-7 max-w-3xl text-[clamp(2.5rem,6.3vw,5.25rem)] leading-[0.99] font-black tracking-[-0.06em] [overflow-wrap:anywhere]"
          >
            <span className="block" data-hero-copy>I build</span>{" "}
            <span className="block text-cobalt" data-hero-copy>AI automation</span>{" "}
            <span className="block" data-hero-copy>and SaaS apps.</span>
          </h1>

          <p
            className="mt-5 max-w-[49ch] text-base leading-[1.65] text-muted-foreground sm:text-lg"
            data-hero-copy
          >
            I built a pipeline at Telkom Indonesia that uses OCR and language
            models to extract metadata from memos and contracts. At Leapsy, I
            integrated AI text-to-speech for language learning.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3" data-hero-copy>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-foreground bg-cobalt px-6 py-3 text-sm font-bold text-primary-foreground shadow-[4px_4px_0_var(--ink)] transition-transform duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              View selected projects <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="/Muhamad_Habibi_Azmi_Fullstack_Engineer_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-foreground bg-card px-6 py-3 text-sm font-bold text-foreground shadow-[3px_3px_0_var(--ink)] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              View CV <FileText aria-hidden="true" className="size-4" />
            </a>
          </div>
          {profile.available ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground" data-hero-copy>
              <span aria-hidden="true" className="size-2 rounded-full bg-cobalt" />
              Available for new projects
            </p>
          ) : null}
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-[5px_5px_0_var(--ink)]" data-hero-project>
          <div className="bg-cobalt px-4 pt-4 pb-3 text-primary-foreground sm:px-6">
            <p className="font-mono text-xs font-bold">{leapsyProject.name}</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight">AI text-to-speech</h2>
            <p className="mt-2 text-sm">I integrated speech synthesis into a language-learning platform.</p>
          </div>
          <div className="bg-muted p-3 sm:px-6 sm:py-4">
            <HeroProjectPreview />
          </div>
          <a
            href="#leapsy-project"
            className="flex min-h-12 items-center justify-between gap-3 border-t-2 border-foreground bg-chartreuse px-4 py-2 text-sm font-bold text-accent-foreground hover:underline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current active:underline sm:px-5"
          >
            <span>Read the {leapsyProject.name} case study</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
