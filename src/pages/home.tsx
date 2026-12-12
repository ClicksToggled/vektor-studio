import { brandList, HeroBlock } from "@/components/ui/hero-01"
import BrandSlider from "@/components/ui/hero-01-utils/brand-slider"
import { ProcessChapters, ServiceDeal } from "@/components/site/blocks"
import { CoinPlanCards } from "@/components/site/coin-plans"
import { CloseBand, Faq, Section, SectionHead, SecondaryCta } from "@/components/site/parts"
import { TaglineReveal } from "@/components/site/tagline-reveal"

export default function Home() {
  return (
    <>
      <HeroBlock />

      <ServiceDeal />

      <TaglineReveal
        lines={[
          "A website that says what you do,",
          "shows what it costs",
          "and makes it easy to get in touch.",
        ]}
      />

      <ProcessChapters title="How a project runs." text="Three steps from your idea to a live website. All you need to bring is the idea." />

      <Section>
        <SectionHead title="Fixed prices, no surprises." text="Pick the plan that fits. You get an exact quote after the first call, before anything is paid." action={<SecondaryCta to="/pricing">Compare plans</SecondaryCta>} />
        <CoinPlanCards />
      </Section>

      <Section className="border-y border-ink/[0.09] bg-linen">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className="text-[clamp(32px,4.4vw,56px)] font-extrabold leading-[1.02] text-ink">Questions people ask first.</h2>
          <Faq />
        </div>
      </Section>

      <CloseBand />

      <BrandSlider brandList={brandList} />
    </>
  )
}
