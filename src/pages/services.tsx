import { Check } from "lucide-react"
import { serviceIcons } from "@/components/site/blocks"
import { CloseBand, PageHero, PrimaryCta, Section, SecondaryCta } from "@/components/site/parts"
import { services } from "@/lib/site"

export default function Services() {
  return (
    <>
      <PageHero
        title="Websites, shops and pages that bring in work."
        text="Every project is designed from scratch for your customers, built on fast modern tools and handed over ready to edit. Pick what you need, or tell us the goal and we will suggest the right fit."
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <PrimaryCta />
          <SecondaryCta to="/pricing">See pricing</SecondaryCta>
        </div>
      </PageHero>

      <Section>
        <div className="divide-y divide-ink/[0.09] border-y border-ink/[0.09]">
          {services.map((s) => {
            const Icon = serviceIcons[s.id]
            return (
              <article key={s.id} id={s.id} className="grid scroll-mt-24 gap-6 py-12 md:grid-cols-[1fr_1.2fr] md:gap-12 md:py-16">
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl bg-ink/[0.05] text-gold-deep">
                    <Icon className="size-6" />
                  </span>
                  <h2 className="mt-6 text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.02] text-ink">{s.title}</h2>
                  <p className="mt-3 text-sm font-bold text-umber">{s.from}</p>
                </div>
                <div>
                  <p className="text-xl font-semibold leading-relaxed text-umber">{s.line}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 rounded-2xl border border-ink/[0.09] bg-card p-4 text-[15px] font-semibold text-umber">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={3} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </Section>
      <CloseBand />
    </>
  )
}
