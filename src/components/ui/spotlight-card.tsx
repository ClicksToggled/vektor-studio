import { useRef, type CSSProperties, type ElementType, type PointerEvent, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  className?: string
  /** The element to render, so the card keeps its meaning (li, article, div). */
  as?: ElementType
  /** Width of the card's own border in pixels, so the glow sits exactly on it. */
  borderWidth?: number
  /** Size of the spotlight in pixels. */
  size?: number
}

/**
 * A card whose border lights up in gold where the pointer is, with a soft gold halo around it,
 * while the pointer is over it. One colour only: the palette's gold.
 * Adapted from the spotlight GlowCard, with the glow measured from the card itself rather than the window.
 */
export function GlowCard({ children, className, as: Tag = "div", borderWidth = 1, size = 260 }: Props) {
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--gx", `${(e.clientX - r.left).toFixed(1)}px`)
    el.style.setProperty("--gy", `${(e.clientY - r.top).toFixed(1)}px`)
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onMove}
      className={cn("glow-card group/glow relative isolate", className)}
      style={{ "--glow-bw": `${borderWidth}px`, "--glow-size": `${size}px` } as CSSProperties}
    >
      {/* A faint gold wash inside the card, under its content. */}
      <span aria-hidden className="glow-wash" />
      {/* The halo: a blurred copy of the lit border. */}
      <span aria-hidden className="glow-halo">
        <span className="glow-ring glow-ring-wide" />
      </span>
      {/* The lit border itself. */}
      <span aria-hidden className="glow-ring" />
      {children}
    </Tag>
  )
}

export default GlowCard
