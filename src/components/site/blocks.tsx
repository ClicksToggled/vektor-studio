import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, Bot, LayoutTemplate, MousePointerClick, RefreshCw, ShieldCheck, ShoppingBag } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { VektorMark } from "@/components/brand/logo"
import { BrowserFrame, type Concept } from "@/components/site/concepts"
import { process, services } from "@/lib/site"
import { cn } from "@/lib/utils"
import { Wrap } from "@/components/site/parts"
import { CardDeal, type DealCard } from "@/components/ui/card-deal"
import { GlowCard } from "@/components/ui/spotlight-card"

export const serviceIcons: Record<string, LucideIcon> = {
  "new-website": LayoutTemplate,
  redesign: RefreshCw,
  landing: MousePointerClick,
  shop: ShoppingBag,
  ai: Bot,
  care: ShieldCheck,
}

/** Each service as a card face. Colours run through the --deal-* variables, so the copy filled with the gold
 *  light gets dark type on polished gold while it flies. */
const serviceCards: DealCard[] = services.map((s) => {
  const Icon = serviceIcons[s.id]
  return {
    label: `${s.title}: ${s.line}`,
    content: (
      <div className="h-full w-full [background:var(--deal-fill,#1a1d1c)] text-[var(--deal-ink,#f1f3f2)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)] [container-type:size]">
        <div className="flex h-full flex-col justify-between p-[7cqw]">
          <span className="grid size-[13cqw] place-items-center rounded-[3.6cqw] bg-[color-mix(in_srgb,var(--deal-ink,#f1f3f2)_8%,transparent)]">
            <Icon className="size-[6cqw]" strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[8cqw] font-extrabold leading-none tracking-[-0.03em]">{s.title}</p>
            <p className="mt-[3cqw] min-h-[calc(3lh)] max-w-[88%] text-[4.3cqw] font-medium leading-[1.35] text-[var(--deal-mute,#a3aca8)]">{s.line}</p>
          </div>
        </div>
      </div>
    ),
  }
})

/** The services, dealt into a grid as the visitor scrolls, lit in polished gold. */
export function ServiceDeal() {
  return (
    <CardDeal
      cards={serviceCards}
      columns={3}
      aspect={0.66}
      radius={28}
      length={3.4}
      tint="#f8a823"
      tintInk="#1d1406"
      tintFill="linear-gradient(90deg, #f3c463 0%, #fcd992 15%, #fbbe48 33%, #f8a823 50%, #fbbf4f 68%, #fde0a4 86%, #f5cd85 100%)"
      shade="#060807"
      curl={90}
      headroom={0.15}
      footroom={0.15}
      aria-labelledby="services-title"
    >
      <div className="absolute inset-0 bg-[#121414]" />
      {/* a gold bloom rises from the dark as the cards land */}
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={{ opacity: "calc(0.05 + var(--form) * 0.55)", translate: "0 calc((1 - var(--form)) * 18svh)" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_100%,#fde0a4_0%,#f8a823_18%,#a8690c_36%,#3d2a0a_56%,#121414_80%,transparent_96%)]" />
      </div>
      {/* the opening line: lifts, blurs and fades as the first card comes up */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
        <h2
          id="services-title"
          className="max-w-[16ch] text-[clamp(40px,6.4vw,84px)] font-extrabold leading-[0.98] text-[#f1f3f2] text-balance"
          style={{
            opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
            translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
            filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
          }}
        >
          Everything a business website needs.
          <span className="mt-3 block text-[0.5em] font-bold text-[#a3aca8]">Six ways we can help. Scroll to see them.</span>
        </h2>
      </div>
      {/* once the cards are down: where to read more */}
      <div
        className="absolute inset-x-0 bottom-[3.5svh] z-10 flex justify-center px-5"
        style={{ opacity: "clamp(0, (var(--form) - 0.85) * 6.7, 1)" }}
      >
        <div className="flex items-center gap-4 rounded-full border border-white/10 bg-[#121414]/85 py-1.5 pl-5 pr-1.5 backdrop-blur-xl">
          <span className="hidden text-sm font-semibold text-[#d7dedb] sm:inline">From one landing page to a full online shop.</span>
          <Link
            to="/services"
            className="inline-flex h-11 items-center gap-1.5 gold-finish rounded-full px-5 text-sm font-bold"
          >
            See all services <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </CardDeal>
  )
}

/** The logo is the process: start, the work, the result. A dot walks the route. */
export function ProcessRoute() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="bg-ink-panel relative grid aspect-square place-items-center overflow-hidden rounded-[32px] border border-ink/[0.09]">
        <VektorMark animate className="w-[58%] text-ivory" title="The Vektor route: start, the work, the result" />
      </div>
      <ol className="space-y-3">
        {process.map((p, i) => (
          <GlowCard as="li" key={p.step} className="grid grid-cols-[56px_1fr] gap-5 rounded-3xl border border-ink/[0.09] bg-card p-6 md:p-7">
            <span className="grid size-14 place-items-center rounded-2xl bg-ink/[0.04]">
              <svg viewBox="0 0 56 56" className="size-9" aria-hidden>
                {i === 0 && <circle cx="28" cy="28" r="16" fill="none" stroke="#1a1712" strokeWidth="9" />}
                {i === 1 && <circle cx="28" cy="28" r="22" fill="#6e675b" />}
                {i === 2 && (
                  <>
                    <circle cx="28" cy="28" r="22" fill="#1a1712" />
                    <defs>
                      <linearGradient id={`route-gold-${i}`} x1="0" x2="1">
                        <stop offset="0" stopColor="#f3c463" />
                        <stop offset=".5" stopColor="#f8a823" />
                        <stop offset="1" stopColor="#fde0a4" />
                      </linearGradient>
                    </defs>
                    <circle cx="28" cy="28" r="8" fill={`url(#route-gold-${i})`} />
                  </>
                )}
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold text-umber">{p.step}</p>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">{p.title}</h3>
              <p className="mt-2 text-[15px] font-medium leading-relaxed text-umber">{p.text}</p>
            </div>
          </GlowCard>
        ))}
      </ol>
    </div>
  )
}

export function ConceptCard({ c, className, size = "md" }: { c: Concept; className?: string; size?: "md" | "lg" }) {
  return (
    <article className={cn("group", className)}>
      <div className="overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-translate-y-0.5">
        <BrowserFrame url={c.url}>
          <div className={cn("aspect-[16/10] overflow-hidden", size === "lg" ? "text-[clamp(9px,1.5vw,17px)]" : "text-[clamp(8px,1vw,12px)]")}>
            <div className="h-full transition-transform duration-700 group-hover:scale-[1.02]">{c.render()}</div>
          </div>
        </BrowserFrame>
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-extrabold text-ink">{c.name}</h3>
        <span className="text-sm font-semibold text-umber">{c.trade}, concept</span>
      </div>
      <p className="mt-2 max-w-[52ch] text-[15px] font-medium text-umber">{c.brief}</p>
    </article>
  )
}

/**
 * How a project runs, as three chapters on a dark band. The big gold step number on the left changes
 * as each step on the right reaches the middle of the screen; the current step is bright, the others dim.
 */
export function ProcessChapters({ title, text }: { title: string; text: string }) {
  const [active, setActive] = useState(0)
  const rows = useRef<(HTMLLIElement | null)[]>([])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    )
    rows.current.forEach((r) => r && io.observe(r))
    return () => io.disconnect()
  }, [])
  return (
    <section className="bg-ink py-20 text-ivory md:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(32px,4.4vw,56px)] font-extrabold leading-[1.02]">{title}</h2>
          <p className="mt-5 max-w-[40ch] text-[17px] font-medium leading-relaxed text-ivory/65">{text}</p>
          <div aria-hidden className="mt-12 hidden items-end gap-6 lg:flex">
            <span
              key={active}
              className="text-gold animate-in fade-in slide-in-from-bottom-4 text-[160px] font-extrabold leading-[0.8] tracking-[-0.06em] duration-500 motion-reduce:animate-none"
            >
              0{active + 1}
            </span>
            <span className="mb-3 text-lg font-bold text-ivory/50">of 0{process.length}</span>
          </div>
        </div>
        <ol>
          {process.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                rows.current[i] = el
              }}
              data-i={i}
              className={cn(
                "border-t border-ivory/15 py-10 transition-opacity duration-500 first:border-t-0 first:pt-0 lg:py-16",
                i === active ? "opacity-100" : "lg:opacity-35",
              )}
            >
              <p className="text-sm font-bold text-gold">{s.step}</p>
              <h3 className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] md:text-5xl">{s.title}</h3>
              <p className="mt-4 max-w-[44ch] text-[17px] font-medium leading-relaxed text-ivory/70">{s.text}</p>
              {i === 0 && (
                <Link to="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold hover:underline">
                  Book your call <ArrowRight className="size-4" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  )
}
