import { useEffect, useState, type ReactNode } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { ArrowRight, Check, Plus } from "lucide-react"

import { Logo, VektorMark } from "@/components/brand/logo"
import Header from "@/components/ui/hero-01-utils/header"
import { navigationData } from "@/components/ui/hero-01"
import { Button } from "@/components/ui/button"
import { GlowCard } from "@/components/ui/spotlight-card"
import { cn } from "@/lib/utils"
import { AnimatedGradient } from "@/components/ui/animated-gradient"
import { faqs, heroGradient, nav, site, type Plan } from "@/lib/site"

export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 md:px-8", className)}>{children}</div>
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <Wrap>{children}</Wrap>
    </section>
  )
}

/** Heading left, supporting line right on wide screens. */
export function SectionHead({ title, text, action }: { title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-2 md:items-end">
      <h2 className="text-[clamp(32px,4.4vw,56px)] font-extrabold leading-[1.02] text-ink">{title}</h2>
      <div className="flex flex-col items-start gap-5 md:items-end md:text-right">
        {text && <p className="max-w-[46ch] text-[17px] font-medium leading-relaxed text-umber">{text}</p>}
        {action}
      </div>
    </div>
  )
}

/** A page's opening band for inner pages, over the same moving gold mist as the home hero. */
export function PageHero({ title, text, children }: { title: ReactNode; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pt-[72px]">
      <AnimatedGradient variant="mist" speed={0.35} opacity={0.75} colors={heroGradient} className="absolute inset-0 -z-10" />
      {/* a soft ivory veil behind the words, and a fade into the page below */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_75%_at_18%_55%,rgba(246,242,233,0.85),transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-ivory" />
      <Wrap className="enter pb-16 pt-16 md:pb-24 md:pt-24">
        <h1 className="max-w-[16ch] text-[clamp(40px,6.4vw,80px)] font-extrabold leading-[0.98] text-ink">{title}</h1>
        <p className="mt-6 max-w-[58ch] text-lg font-medium leading-relaxed text-umber">{text}</p>
        {children}
      </Wrap>
    </section>
  )
}

export function PrimaryCta({ to = "/contact", children = "Start a project", className }: { to?: string; children?: ReactNode; className?: string }) {
  return (
    <Button asChild size="lg" className={cn("h-13 rounded-xl px-7 text-base font-bold", className)}>
      <Link to={to}>
        {children} <ArrowRight className="ml-1.5 size-4" />
      </Link>
    </Button>
  )
}

export function SecondaryCta({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Button
      asChild
      size="lg"
      variant="outline"
      className={cn("h-13 rounded-xl border-ink/15 bg-card/60 px-7 text-base font-bold text-ink transition-transform hover:-translate-y-px hover:bg-card hover:text-ink active:translate-y-px", className)}
    >
      <Link to={to}>{children}</Link>
    </Button>
  )
}

export function PlanCard({ plan, glow = false }: { plan: Plan; glow?: boolean }) {
  const Card = glow ? GlowCard : "article"
  return (
    <Card
      {...(glow ? { as: "article", borderWidth: plan.featured ? 2 : 1 } : {})}
      className={cn(
        "relative flex flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-0.5 md:p-8",
        plan.featured
          ? "border-2 border-transparent shadow-[0_24px_48px_-28px_#b8770f99] [background:linear-gradient(var(--color-card),var(--color-card))_padding-box,var(--gold-gradient)_border-box]"
          : "border-ink/[0.09] bg-card",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl font-extrabold text-ink">{plan.name}</h3>
        {plan.featured && <span className="rounded-lg border border-gold-edge bg-gold px-3 py-1 text-xs font-bold text-gold-ink">Most chosen</span>}
      </div>
      <p className="mt-3 min-h-[3.2em] text-[15px] font-medium text-umber">{plan.forWho}</p>
      <p className="mt-6 flex items-baseline gap-1.5 text-ink">
        {plan.from && <span className="text-sm font-semibold text-umber">from</span>}
        <span className="text-xl font-bold text-umber">{site.currency}</span>
        <span className="text-5xl font-extrabold tracking-[-0.04em]">{plan.price}</span>
      </p>
      <p className="mt-1 text-sm font-semibold text-umber">Paid once, ready in {plan.timeline}</p>
      <ul className="mt-7 space-y-3 border-t border-ink/[0.09] pt-6 text-[15px] font-medium text-umber">
        {plan.includes.map((i) => (
          <li key={i} className="flex gap-3">
            <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={3} />
            {i}
          </li>
        ))}
      </ul>
      <Button
        asChild
        className={cn(
          "mt-8 h-12 rounded-xl font-bold",
          !plan.featured && "[background-image:none] border-ink/15 bg-ivory text-ink shadow-none hover:bg-linen hover:shadow-none [&::after]:hidden",
        )}
      >
        <Link to={`/contact?plan=${plan.id}`}>Get a {plan.name} quote</Link>
      </Button>
    </Card>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-ink/[0.09] border-y border-ink/[0.09]">
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <button
              id={`faq-${i}`}
              aria-expanded={isOpen}
              aria-controls={`faq-a-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold text-ink transition-colors hover:text-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-xl"
            >
              {f.q}
              <Plus className={cn("size-5 shrink-0 text-umber transition-transform duration-300", isOpen && "rotate-45 text-gold-deep")} />
            </button>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-${i}`} hidden={!isOpen} className="max-w-[70ch] pb-6 text-[17px] font-medium leading-relaxed text-umber">
              {f.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Closing band before the footer: one action. */
export function CloseBand() {
  return (
    <section className="py-20 md:py-28">
      <Wrap>
        <div className="bg-ink-panel relative overflow-hidden rounded-[32px] px-6 py-16 text-center md:px-16 md:py-24">
          <VektorMark animate className="mx-auto size-16 text-ivory md:size-20" />
          <h2 className="mx-auto mt-8 max-w-[16ch] text-[clamp(34px,5vw,64px)] font-extrabold leading-[1] text-ivory">
            Tell us about your business.
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-lg font-medium text-[#c9c1b2]">
            A short call, then a fixed quote within {site.replyTime}. No pressure, no jargon.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryCta>Book a free call</PrimaryCta>
            <SecondaryCta to="/pricing" className="border-ivory/20 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory">See pricing</SecondaryCta>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-ink/[0.09] bg-linen">
      <Wrap className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-[17px]" />
          <p className="mt-5 max-w-[34ch] text-[15px] font-medium text-umber">
            A small web studio building fast, custom websites for businesses that want more customers.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-bold text-umber">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link to={n.href} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-umber underline-offset-4 transition-colors hover:text-ink hover:underline">
                  {n.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold text-umber">Start a project</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-flex min-h-11 items-center text-lg font-bold text-ink underline-offset-4 hover:text-gold-deep hover:underline">
            {site.email}
          </a>
          <p className="mt-1 text-[15px] font-medium text-umber">Replies within {site.replyTime}.</p>
        </div>
      </Wrap>
      <Wrap className="flex flex-col justify-between gap-2 border-t border-ink/[0.09] py-4 text-sm text-umber sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Vektor Studio</span>
        <nav aria-label="Legal" className="flex gap-6">
          <Link to="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline">
            Privacy policy
          </Link>
          <Link to="/terms" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline">
            Terms of use
          </Link>
        </nav>
      </Wrap>
    </footer>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // jump to a section when a link carries one (e.g. /services#shop), else to the top
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) {
      const t = setTimeout(() => el.scrollIntoView({ behavior: "instant" }), 0)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash])
  return (
    <>
      <Header navigationData={navigationData} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
