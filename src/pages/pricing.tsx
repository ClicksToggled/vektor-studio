import { Check } from "lucide-react"
import { CloseBand, Faq, PageHero, PlanCard, Section, SectionHead, SecondaryCta } from "@/components/site/parts"
import { care, plans, site } from "@/lib/site"

export default function Pricing() {
  return (
    <>
      <PageHero
        title="Clear prices for every size of business."
        text="Three plans with fixed prices and an optional care plan. After a short call you get an exact quote in writing, and nothing is paid until you approve it."
      />
      <Section className="pt-12 md:pt-16">
        <div className="grid gap-3 lg:grid-cols-3">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} glow />
          ))}
        </div>

        <div className="mt-3 grid gap-8 rounded-3xl border border-ink/[0.09] bg-card p-7 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:p-8">
          <div>
            <h3 className="text-2xl font-extrabold text-ink">{care.name}</h3>
            {care.price ? (
              <p className="mt-2 flex items-baseline gap-1.5 text-ink">
                <span className="text-lg font-bold text-umber">{site.currency}</span>
                <span className="text-4xl font-extrabold tracking-[-0.04em]">{care.price}</span>
                <span className="text-sm font-semibold text-umber">a {care.per}</span>
              </p>
            ) : (
              <p className="mt-2 text-lg font-bold text-umber">Priced on request</p>
            )}
          </div>
          <ul className="grid gap-2 text-[15px] font-medium text-umber sm:grid-cols-2">
            {care.includes.map((i) => (
              <li key={i} className="flex gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={3} />
                {i}
              </li>
            ))}
          </ul>
          <SecondaryCta to="/contact?plan=care">Add care</SecondaryCta>
        </div>
      </Section>

      <Section className="border-y border-ink/[0.09] bg-linen">
        <SectionHead title="Before you ask." text="Still unsure which plan fits? Send a note and we will tell you honestly, even if the answer is the smallest one." />
        <Faq />
      </Section>
      <CloseBand />
    </>
  )
}
