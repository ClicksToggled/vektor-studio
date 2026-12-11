import { useEffect, useRef, useState } from "react"

import { Wrap } from "@/components/site/parts"
import { cn } from "@/lib/utils"

const stops = [
  { label: "Start", title: "Your idea", text: "The open ring. Nothing is fixed yet, so we listen first." },
  { label: "The work", title: "Design and build", text: "The lowest point, where the real work happens and the site takes shape." },
  { label: "Result", title: "Launch", text: "The biggest node. A finished site, live on your domain and yours to keep." },
]

/* The mark's geometry, in its own 0 to 100 box. */
const A = { x: 20, y: 20 } // start, open ring
const B = { x: 50, y: 82 } // the work
const C = { x: 80, y: 20 } // result
const seg1 = Math.hypot(B.x - A.x, B.y - A.y)
const seg2 = Math.hypot(C.x - B.x, C.y - B.y)
const total = seg1 + seg2
const along = (t: number) => {
  const d = t * total
  if (d <= seg1) return { x: A.x + ((B.x - A.x) * d) / seg1, y: A.y + ((B.y - A.y) * d) / seg1 }
  const e = (d - seg1) / seg2
  return { x: B.x + (C.x - B.x) * e, y: B.y + (C.y - B.y) * e }
}
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Why the logo is a route. The section holds still while you scroll through it. A gold head travels the logo's path, drawing it as it goes,
 * and each stop lights up with its words as the head reaches it.
 */
export function RouteScroll({ title, text }: { title: string; text: string }) {
  const sec = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    if (reduced()) return setP(1)
    let frame = 0
    const update = () => {
      frame = 0
      const r = sec.current!.getBoundingClientRect()
      setP(clamp((-r.top + innerHeight * 0.1) / (r.height - innerHeight * 1.1)))
    }
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener("scroll", on, { passive: true })
    addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener("scroll", on)
      removeEventListener("resize", on)
    }
  }, [])
  const draw = clamp((p - 0.08) / 0.8)
  const tip = along(draw)
  const reached = [draw > 0.001, draw >= seg1 / total - 0.002, draw >= 0.999]
  const current = reached[2] ? 2 : reached[1] ? 1 : 0

  return (
    <section ref={sec} className="relative h-[280svh] bg-linen">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-[72px]">
        <Wrap className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-[clamp(32px,4.4vw,56px)] font-extrabold leading-[1.02] text-ink">{title}</h2>
            <p className="mt-5 hidden max-w-[40ch] text-[17px] font-medium leading-relaxed text-umber md:block">{text}</p>
            {/* The stop the gold head is at, in words. On phones this is the only label. */}
            <div className="mt-5 min-h-[120px] rounded-3xl md:mt-8 border border-ink/[0.09] bg-card p-6">
              <p className="text-sm font-bold text-gold-deep">
                {current + 1} of 3 · {stops[current].label}
              </p>
              <p key={current} className="mt-2 text-2xl font-extrabold text-ink animate-in fade-in slide-in-from-bottom-2 duration-500">
                {stops[current].title}
              </p>
              <p key={`t${current}`} className="mt-1 text-[15px] font-medium text-umber animate-in fade-in duration-500">
                {stops[current].text}
              </p>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[min(560px,40svh)] lg:max-w-[min(560px,62svh)]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="route-scroll-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fcd992" />
                  <stop offset=".5" stopColor="#f8a823" />
                  <stop offset="1" stopColor="#b8882f" />
                </linearGradient>
                <filter id="route-scroll-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
              </defs>
              {/* The route, faint, waiting to be drawn. */}
              <path d="M20,20 L50,82 L80,20" fill="none" stroke="#1a1712" strokeOpacity=".08" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
              {/* The route, drawn in ink up to the head. */}
              <path
                d="M20,20 L50,82 L80,20"
                fill="none"
                stroke="#1a1712"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - draw}
              />
              {/* The three stops. */}
              <circle cx="20" cy="20" r="11" fill="none" strokeWidth="8" stroke={reached[0] ? "#1a1712" : "rgba(26,23,18,.15)"} className="transition-[stroke] duration-500" />
              {[B, C].map((n, i) => (
                <circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r="15"
                  fill="#1a1712"
                  style={{ transformOrigin: `${n.x}px ${n.y}px`, transform: `scale(${reached[i + 1] ? 1 : 0.4})`, opacity: reached[i + 1] ? 1 : 0.15 }}
                  className="transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                />
              ))}
              {/* The gold head with its glow. */}
              <circle cx={tip.x} cy={tip.y} r="9" fill="#f8a823" opacity=".55" filter="url(#route-scroll-glow)" />
              <circle cx={tip.x} cy={tip.y} r="5.5" fill="url(#route-scroll-gold)" />
            </svg>
            {/* Labels beside each stop on wider screens. */}
            {[A, B, C].map((n, i) => (
              <div
                key={i}
                className={cn(
                  "absolute hidden whitespace-nowrap text-sm font-bold transition-[opacity,transform] duration-500 md:block",
                  reached[i] ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  i === current ? "text-gold-deep" : "text-umber",
                )}
                style={{
                  left: `${n.x}%`,
                  // Clear of each stop: above the two top ones, below the bottom one.
                  top: i === 1 ? `${n.y + 18}%` : `${n.y - 18}%`,
                  translate: i === 1 ? "-50% 0" : "-50% -100%",
                }}
              >
                {stops[i].label}
              </div>
            ))}
          </div>
        </Wrap>
      </div>
    </section>
  )
}

