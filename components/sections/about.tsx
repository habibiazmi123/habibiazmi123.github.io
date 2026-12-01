import { SectionHeader } from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { profile } from "@/lib/portfolio"
import CountUp from "@/components/reactbits/count-up"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
      <SectionHeader
        eyebrow="Track record"
        title="A career spent shipping the hard parts."
        description="Seven years building production systems for teams and customers across telecom, SaaS, healthcare, and HR tech."
      />

      <div
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        data-animate="group"
      >
        {profile.stats.map((stat) => {
          const [, amount, suffix] = /^(\d+)(.*)$/.exec(stat.value) ?? []
          return (
            <Card
              key={stat.label}
              className="bg-card odd:bg-cobalt odd:text-primary-foreground even:bg-chartreuse even:text-accent-foreground"
            >
              <CardContent className="px-5">
                <p className="font-mono text-3xl font-black tracking-tight text-inherit">
                  {amount ? (
                    <>
                      <span className="sr-only">{stat.value}</span>
                      <CountUp to={Number(amount)} suffix={suffix} duration={0.8} />
                    </>
                  ) : stat.value}
                </p>
                <p className="mt-1 text-sm font-bold text-inherit">{stat.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div
        className="mt-12 max-w-3xl rounded-xl border-2 border-foreground bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-[4px_4px_0_var(--ink)] sm:p-8 sm:text-base"
        data-animate
      >
        <p>
          I&apos;m a Full Stack Software Engineer based in {profile.location},
          currently building identity, access management, and AI document
          platforms at Telkom Indonesia. My work spans scalable backend
          services, modern web apps, and LLM-powered automation across
          telecommunications, healthcare, and HR technology.
        </p>
        <p>
          I care about software quality, security, system integration, and the
          design decisions that help teams run and maintain their software.
        </p>
      </div>
    </section>
  )
}
