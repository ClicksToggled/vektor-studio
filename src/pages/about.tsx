import { ProcessRoute } from "@/components/site/blocks"
import { GlowCard } from "@/components/ui/spotlight-card"
import { CloseBand, PageHero, Section, SectionHead } from "@/components/site/parts"
import BrandSlider from "@/components/ui/hero-01-utils/brand-slider"
import { brandList } from "@/components/ui/hero-01"

const principles = [
  { title: "Plain words", text: "Your visitors should know what you do and how to reach you within five seconds. We cut everything that gets in the way." },
  { title: "Fast by default", text: "Small pages, sharp images, no bloated themes. Fast sites rank better and lose fewer visitors on slow phones." },
  { title: "Yours to keep", text: "You own the domain, the code and the content. Nothing locks you in, and a handover so you can edit things yourself." },
  { title: "One point of contact", text: "You talk to the person designing and building your site, not an account manager passing notes along." },
]

export default function About() {
  return (
    <>
      <PageHero
        title="A small studio that builds websites people use."
        text="Vektor Studio designs and builds websites for small businesses, startups and creators. We keep teams small and prices fixed, so every project gets full attention from the first call to launch day."
      />
      <Section>
        <SectionHead title="What we care about." text="Four rules every site we ship has to pass." />
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((p) => (
            <GlowCard key={p.title} className="rounded-3xl border border-ink/[0.09] bg-card p-7 md:p-8">
              <h3 className="text-2xl font-extrabold text-ink">{p.title}</h3>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-umber">{p.text}</p>
            </GlowCard>
          ))}
        </div>
      </Section>
      <Section className="border-y border-ink/[0.09] bg-linen">
        <SectionHead title="Why the logo is a route." text="Every project starts somewhere, does the work in the middle and lands as something finished. The mark draws exactly that path." />
        <ProcessRoute />
      </Section>
      <BrandSlider brandList={brandList} title="The tools we design and build with" />
      <CloseBand />
    </>
  )
}
