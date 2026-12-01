import { allTech } from "@/lib/portfolio"

function Badge({ item }: { item: string }) {
  return (
    <li className="inline-flex shrink-0 items-center rounded-md border-2 border-foreground bg-card px-3 py-1.5 text-xs font-bold text-foreground shadow-[3px_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5">
      {item}
    </li>
  )
}

export function Technologies() {
  return (
    <section
      id="technologies"
      className="mx-auto max-w-6xl px-5 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center" data-animate>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Tech Stack
        </h2>
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-4" data-animate>
        {allTech.map((item) => <Badge key={item} item={item} />)}
      </ul>
    </section>
  )
}
