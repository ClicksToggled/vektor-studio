import { cn } from "@/lib/utils"

type MarkProps = { className?: string; animate?: boolean; title?: string }

/** The Vektor mark: start (open ring), the work (low node), result (large node). */
export function VektorMark({ className, animate = false, title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("block overflow-visible", className)}
      fill="currentColor"
      stroke="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g strokeWidth={11} strokeLinecap="round">
        <line x1="20" y1="20" x2="50" y2="80" />
        <line x1="80" y1="20" x2="50" y2="80" />
      </g>
      <circle cx="20" cy="20" r="11" fill="none" strokeWidth={8} />
      <circle cx="80" cy="20" r="15" stroke="none" />
      <circle cx="50" cy="82" r="15" stroke="none" />
      {animate && (
        <circle r="4.5" fill="#f8a823" stroke="none" className="motion-reduce:hidden">
          <animateMotion
            dur="3.2s"
            repeatCount="indefinite"
            keyPoints="0;0;1;1"
            keyTimes="0;.15;.85;1"
            calcMode="linear"
            path="M20,20 L50,82 L80,20"
          />
        </circle>
      )}
    </svg>
  )
}

/** Horizontal logo: mark, then "Vektor" with "Studio" underneath in a lighter weight. */
export function Logo({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <VektorMark animate={animate} className="size-[2.1em]" />
      <span className="flex flex-col leading-[0.95]">
        <span className="text-[1.15em] font-extrabold tracking-[-0.035em]">Vektor</span>
        <span className="text-[0.95em] font-medium tracking-[-0.01em] text-umber">Studio</span>
      </span>
    </span>
  )
}
