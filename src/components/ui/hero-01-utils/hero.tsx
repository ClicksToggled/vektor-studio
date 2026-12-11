import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { AnimatedGradient } from "@/components/ui/animated-gradient"
import { Button } from "@/components/ui/button"
import { heroGradient, plans, site } from "@/lib/site"

/** Optional row of real client faces. Leave empty until you have clients who agreed to be shown. */
export type AvatarList = { image: string; name?: string }

export default function HeroSection({ avatarList = [] }: { avatarList?: AvatarList[] }) {
  const from = plans[0].price

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-[72px]">
      {/* the moving mist, in the brand colours (set in src/lib/site.ts) */}
      <AnimatedGradient variant="mist" speed={0.35} opacity={0.75} colors={heroGradient} className="absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-ivory" />
      {/* a soft shade behind the words so they stay easy to read */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(58%_52%_at_50%_50%,rgba(246,242,233,0.8),transparent_78%)]" />

      <div className="mx-auto max-w-[1240px] w-full px-5 py-16 md:px-8 md:py-20">
        <div className="enter mx-auto flex max-w-[880px] flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/[0.09] bg-card/70 py-1.5 pl-2 pr-4 text-[13px] font-semibold text-umber">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold-deep/40 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-gold" />
            </span>
            Taking new website projects
          </span>

          <h1 className="mt-6 text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] text-ink">
            Websites that turn visitors into customers.
          </h1>

          <p className="mt-6 max-w-[56ch] text-[17px] font-medium leading-relaxed text-umber md:text-lg">
            Vektor Studio designs and builds custom websites for small businesses, startups and creators.
            Fixed prices from {site.currency}{" "}
            {from}, live in as little as two weeks.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="h-13 rounded-xl px-7 text-base font-bold">
              <Link to="/contact">
                Start a project <ArrowRight className="ml-1.5 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 rounded-xl border-ink/15 bg-card/60 px-7 text-base font-bold text-ink transition-transform hover:-translate-y-px hover:bg-card hover:text-ink active:translate-y-px"
            >
              <Link to="/pricing">See pricing</Link>
            </Button>
          </div>

          {avatarList.length > 0 && (
            <div className="mt-6 flex items-center gap-3 text-sm text-umber">
              <div className="flex -space-x-2">
                {avatarList.map((a, i) => (
                  <img key={i} src={a.image} alt={a.name ?? ""} className="size-8 rounded-full border-2 border-ivory object-cover" />
                ))}
              </div>
              Clients we have launched
            </div>
          )}
        </div>

      </div>
    </section>
  )
}
