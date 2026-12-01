"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { leapsyProject, projects } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import { ProjectModal } from "@/components/project-modal"

export function ProjectTag({ label }: { label: string; accent?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-foreground/30 bg-card px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-muted-foreground uppercase">
      <span className="size-1.5 rounded-full bg-cobalt" />
      {label}
    </span>
  )
}

export function BrowserFrame({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-xl border-2 border-foreground bg-card",
        className
      )}
    >
      <div className="relative flex-1 overflow-hidden bg-background">
        {children}
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  featured = false,
  onClick,
}: {
  project: (typeof projects)[number]
  featured?: boolean
  onClick: () => void
}) {
  const id = featured ? "featured-project" : project === leapsyProject ? "leapsy-project" : undefined

  return (
    <article
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      tabIndex={id ? -1 : undefined}
      data-animate={featured ? undefined : ""}
      className={cn(
        "group relative isolate flex min-w-0 scroll-mt-24 flex-col justify-end overflow-hidden rounded-xl border-2 border-foreground bg-card text-foreground",
        featured ? "pt-44 sm:pt-60" : "pt-36 sm:pt-40"
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          fill
          loading={project === leapsyProject ? "eager" : undefined}
          sizes={featured ? "(min-width: 1152px) 1112px, 100vw" : "(min-width: 1152px) 546px, (min-width: 640px) 50vw, 100vw"}
          className="pointer-events-none -z-10 object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]"
        />
      ) : null}

      <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-2 font-mono text-xs">
        {featured ? <span className="rounded-md bg-chartreuse px-2 py-1 font-bold text-accent-foreground">Featured</span> : null}
        {project.period ? <span className="rounded-md border border-foreground/20 bg-card px-2 py-1 text-card-foreground">{project.period}</span> : null}
      </div>

      <div
        data-featured-intro={featured ? "" : undefined}
        className={cn(
          "relative flex flex-wrap items-end justify-between gap-x-6 gap-y-4 bg-card/90 p-5 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-16 before:bg-linear-to-t before:from-card/90 before:to-transparent dark:bg-background/80 dark:before:from-background/80",
          featured ? "sm:p-8" : "sm:p-6"
        )}
      >
        <div className="max-w-xl">
          {project.outcome ? (
            <p className="mb-2 font-mono text-xs font-semibold text-foreground dark:text-chartreuse">
              {project.outcome}
            </p>
          ) : null}
          <h3
            id={id ? `${id}-title` : undefined}
            className={cn("font-black tracking-tight", featured ? "text-3xl sm:text-5xl" : "text-2xl")}
          >
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-foreground">{project.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <button
            type="button"
            onClick={onClick}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-chartreuse px-3 text-sm font-bold text-accent-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:underline"
          >
            View case study <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:underline"
            >
              View project <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null)
  const [featured, ...rest] = projects

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-5 pt-10 pb-16 sm:pt-14 sm:pb-24">
      <SectionHeader
        eyebrow="Selected work"
        title="Selected projects"
        description="Real platforms I've built or shaped, from enterprise identity to SaaS and civic tech."
      />

      <div className="mt-10">
        <ProjectCard
          project={featured}
          featured
          onClick={() => setSelectedProject(featured)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {rest.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
