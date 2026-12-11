import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** A browser window frame with a URL bar. */
export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1d1c] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]", className)}>
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto w-full max-w-xs truncate rounded-full bg-white/[0.05] px-3 py-1 text-center text-xs font-medium text-steel">
          {url}
        </div>
        <span className="w-[42px]" />
      </div>
      {children}
    </div>
  )
}

export type Concept = {
  id: string
  name: string
  trade: string
  url: string
  brief: string
  built: string[]
  render: () => ReactNode
}

/* Each concept is a small live HTML site, drawn in its own palette. */
export const concepts: Concept[] = [
  {
    id: "harbour",
    name: "Harbour Dental",
    trade: "Dental clinic",
    url: "harbourdental.example",
    brief: "A calm, trustworthy clinic site where booking a check-up takes two taps.",
    built: ["Online booking", "Treatment pages", "Google reviews block"],
    render: () => (
      <div className="flex min-h-full flex-col bg-[#f3f8f8] p-[5%] text-[#0d3b3f]">
        <div className="flex items-center justify-between text-[0.7em] font-semibold">
          <span className="flex items-center gap-[0.4em] text-[1.15em] font-extrabold"><span className="inline-block size-[1em] rounded-full bg-[#1aa39a]" />Harbour Dental</span>
          <span className="hidden gap-[1.4em] opacity-70 sm:flex"><span>Treatments</span><span>Prices</span><span>Team</span></span>
          <span className="rounded-full bg-[#0d3b3f] px-[1em] py-[0.45em] text-[#f3f8f8]">Book a visit</span>
        </div>
        <div className="mt-[6%] grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-[5%]">
          <div>
            <p className="text-[0.62em] font-bold uppercase tracking-[0.12em] text-[#1aa39a]">Family dentist, Harbourside</p>
            <p className="mt-[0.4em] text-[2.1em] font-extrabold leading-[1.02] tracking-[-0.04em]">Check-ups without the nerves.</p>
            <p className="mt-[0.7em] max-w-[26ch] text-[0.72em] opacity-75">Same-week appointments, clear prices and a team that explains every step.</p>
            <div className="mt-[1em] flex gap-[0.5em] text-[0.68em] font-bold">
              <span className="rounded-full bg-[#1aa39a] px-[1.2em] py-[0.6em] text-white">Book a check-up</span>
              <span className="rounded-full border border-[#0d3b3f]/20 px-[1.2em] py-[0.6em]">See prices</span>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2em] bg-[linear-gradient(160deg,#bfe6e2,#7fcbc4_60%,#1aa39a)]">
            <div className="absolute inset-x-[12%] bottom-0 h-[62%] rounded-t-full bg-[#0d3b3f]/80" />
            <div className="absolute left-1/2 top-[18%] size-[26%] -translate-x-1/2 rounded-full bg-[#f3e2d4]" />
            <div className="absolute bottom-[8%] left-[8%] rounded-[0.8em] bg-white px-[0.9em] py-[0.6em] text-[0.55em] font-bold shadow-lg">Next free slot<br /><span className="text-[1.5em] text-[#1aa39a]">Thu 10:30</span></div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "fieldnote",
    name: "Fieldnote Coffee",
    trade: "Cafe and roastery",
    url: "fieldnote.example",
    brief: "A warm cafe site with the menu up front and beans to order online.",
    built: ["Menu with prices", "Bean shop", "Opening hours and map"],
    render: () => (
      <div className="flex min-h-full flex-col bg-[#f4ece1] p-[5%] text-[#2b1a10]">
        <div className="flex items-center justify-between text-[0.7em] font-semibold">
          <span className="font-serif text-[1.3em] italic">Fieldnote</span>
          <span className="hidden gap-[1.4em] opacity-70 sm:flex"><span>Menu</span><span>Beans</span><span>Visit</span></span>
          <span className="rounded-full bg-[#b5562b] px-[1em] py-[0.45em] text-white">Order beans</span>
        </div>
        <div className="mt-[5%] grid flex-1 grid-cols-[1fr_1.1fr] items-stretch gap-[4%]">
          <div className="relative overflow-hidden rounded-[1em] bg-[radial-gradient(60%_60%_at_50%_45%,#e9c9a3,#b5562b_70%,#5c2a14)]">
            <div className="absolute left-1/2 top-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.5em] border-[#f4ece1] bg-[#4a2614]" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-serif text-[2.2em] leading-[1] tracking-[-0.02em]">Slow coffee, fast mornings.</p>
            <div className="mt-[0.9em] space-y-[0.35em] text-[0.7em]">
              {[["Flat white", "3.80"], ["Filter of the day", "3.20"], ["Cardamom bun", "3.50"]].map(([a, b]) => (
                <div key={a} className="flex justify-between border-b border-[#2b1a10]/15 pb-[0.35em]"><span>{a}</span><span className="font-bold">{b}</span></div>
              ))}
            </div>
            <p className="mt-[0.9em] text-[0.62em] font-bold text-[#b5562b]">Open today 7:30 to 16:00</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "ledgerly",
    name: "Ledgerly",
    trade: "Software startup",
    url: "ledgerly.example",
    brief: "A product site for a bookkeeping app: one promise, the real screen, a free trial.",
    built: ["Product tour", "Pricing table", "Trial sign-up"],
    render: () => (
      <div className="flex min-h-full flex-col bg-[#0f1720] p-[5%] text-[#e8eef5]">
        <div className="flex items-center justify-between text-[0.7em] font-semibold">
          <span className="flex items-center gap-[0.4em] text-[1.15em] font-extrabold"><span className="inline-block size-[0.9em] rotate-45 rounded-[0.15em] bg-[#ff8a3d]" />Ledgerly</span>
          <span className="hidden gap-[1.4em] opacity-60 sm:flex"><span>Product</span><span>Pricing</span><span>Docs</span></span>
          <span className="rounded-[0.5em] bg-[#ff8a3d] px-[1em] py-[0.45em] text-[#0f1720]">Start free</span>
        </div>
        <p className="mx-auto mt-[5%] max-w-[18ch] text-center text-[2em] font-extrabold leading-[1.02] tracking-[-0.04em]">Books that close themselves.</p>
        <div className="mx-auto mt-[4%] w-[86%] flex-1 rounded-t-[0.8em] border border-white/10 bg-[#16212c] p-[3%]">
          <div className="grid grid-cols-3 gap-[3%] text-[0.55em]">
            {[["Income", "48,210"], ["Expenses", "19,874"], ["To review", "12"]].map(([a, b]) => (
              <div key={a} className="rounded-[0.6em] bg-white/[0.04] p-[8%]"><p className="opacity-60">{a}</p><p className="text-[1.6em] font-extrabold">{b}</p></div>
            ))}
          </div>
          <div className="mt-[4%] flex h-[5em] items-end gap-[2%]">
            {[40, 62, 48, 75, 58, 88, 70, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[0.2em] bg-[#ff8a3d]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "mori",
    name: "Atelier Mori",
    trade: "Furniture maker",
    url: "ateliermori.example",
    brief: "A quiet, gallery-like shop for handmade oak furniture, made to order.",
    built: ["Product catalogue", "Made-to-order enquiries", "Workshop journal"],
    render: () => (
      <div className="flex min-h-full flex-col bg-[#ebe6dd] p-[5%] text-[#22201c]">
        <div className="flex items-center justify-between text-[0.7em] font-semibold">
          <span className="text-[1.1em] font-extrabold uppercase tracking-[0.2em]">Mori</span>
          <span className="hidden gap-[1.4em] opacity-70 sm:flex"><span>Tables</span><span>Chairs</span><span>Journal</span></span>
          <span className="border-b border-[#22201c] pb-[0.1em]">Enquire</span>
        </div>
        <div className="mt-[5%] grid flex-1 grid-cols-3 gap-[3%]">
          {[["Oak bench", "1,250"], ["Low table", "980"], ["Side chair", "640"]].map(([n, p], i) => (
            <div key={n} className="flex flex-col">
              <div className="relative flex-1 overflow-hidden rounded-[0.4em] bg-[#d9d1c3]">
                <div className={cn("absolute bottom-[22%] left-[14%] right-[14%] rounded-[0.15em] bg-[#a87b4f]", i === 2 ? "h-[40%] left-[30%] right-[30%]" : "h-[9%]")} />
                <div className="absolute bottom-[8%] left-[20%] h-[14%] w-[5%] bg-[#8b6340]" />
                <div className="absolute bottom-[8%] right-[20%] h-[14%] w-[5%] bg-[#8b6340]" />
              </div>
              <p className="mt-[0.5em] text-[0.62em] font-bold">{n}</p>
              <p className="text-[0.58em] opacity-60">from {p}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]
