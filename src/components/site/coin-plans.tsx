import { lazy, Suspense, useEffect, useRef, useState } from "react"

import { PlanCard } from "@/components/site/parts"
import { plans } from "@/lib/site"

// The 3D coins load only when the cards are about to scroll into view, so pages open light.
const CoinStage = lazy(() => import("@/components/ui/coin-plan-picker").then((m) => ({ default: m.CoinStage })))
const metalsFor = () => import("@/components/ui/coin-plan-picker").then((m) => m.VEKTOR_METALS)

type Finish = "champagne" | "gold" | "ink"
/** Launch: champagne gold. Business: button gold. Commerce: logo black with a gold mark. */
const finishFor: Record<string, Finish> = { launch: "champagne", business: "gold", commerce: "ink" }

/** The three plan cards, each with a Vektor coin on top that flips when you point at the card. */
export function CoinPlanCards() {
  const [spins, setSpins] = useState(() => plans.map(() => 0))
  const [metals, setMetals] = useState<Awaited<ReturnType<typeof metalsFor>> | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        metalsFor().then(setMetals)
      },
      { rootMargin: "800px 0px" },
    )
    io.observe(grid.current!)
    return () => io.disconnect()
  }, [])
  const spin = (i: number) => setSpins((s) => s.map((v, j) => (j === i ? v + 1 : v)))

  return (
    <div ref={grid} className="grid gap-x-3 gap-y-20 pt-16 lg:grid-cols-3">
      {plans.map((p, i) => (
        <div key={p.id} onMouseEnter={() => spin(i)} onFocusCapture={() => spin(i)} className="relative">
          <div className="absolute -top-16 left-1/2 z-10 size-36 -translate-x-1/2">
            <Suspense fallback={null}>
              {metals && <CoinStage metals={[metals[finishFor[p.id] ?? "gold"]]} spin={spins[i]} glow={0.5} kick={false} className="size-full" />}
            </Suspense>
          </div>
          <div className="[&>article]:pt-20">
            <PlanCard plan={p} glow />
          </div>
        </div>
      ))}
    </div>
  )
}
