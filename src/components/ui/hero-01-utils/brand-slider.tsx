/** A slow marquee of real tool logos (from simple-icons), not invented client logos. */
export type BrandList = {
  name: string
  path: string // SVG path on a 24x24 grid
  hex: string // the tool's own brand colour, shown on hover
}

export default function BrandSlider({ brandList, title = "Built with the tools the best sites run on" }: { brandList: BrandList[]; title?: string }) {
  const row = [...brandList, ...brandList]
  return (
    <section aria-label="Tools we build with" className="border-y border-ink/[0.09] bg-ivory py-10">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="text-center text-sm font-semibold text-umber">{title}</p>
      </div>
      <div className="group relative mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row.map((b, i) => (
            <li key={i} aria-hidden={i >= brandList.length} className="flex items-center gap-3 text-umber transition-colors" style={{ ["--hex" as string]: `#${b.hex}` }}>
              <svg viewBox="0 0 24 24" className="size-7 fill-current transition-colors [li:hover>&]:fill-[var(--hex)]" role="img" aria-label={b.name}>
                <path d={b.path} />
              </svg>
              <span className="text-lg font-bold tracking-tight text-umber">{b.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
