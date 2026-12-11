import { ConceptCard } from "@/components/site/blocks"
import { concepts } from "@/components/site/concepts"
import { CloseBand, PageHero, PrimaryCta, Section } from "@/components/site/parts"

export default function Work() {
  return (
    <>
      <PageHero
        title="Four trades, four very different sites."
        text="These are studio concepts for imaginary businesses, made to show how a site changes with the trade: a clinic, a cafe, a software startup and a furniture maker. Real client work will appear here as projects launch."
      >
        <div className="mt-9">
          <PrimaryCta>Be the first case study</PrimaryCta>
        </div>
      </PageHero>
      <Section>
        <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
          {concepts.map((c) => (
            <div key={c.id}>
              <ConceptCard c={c} size="lg" />
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.built.map((b) => (
                  <li key={b} className="rounded-full border border-ink/[0.09] px-3 py-1 text-sm font-semibold text-umber">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <CloseBand />
    </>
  )
}
