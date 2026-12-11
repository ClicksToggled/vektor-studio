import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * A silent project video that plays on its own while it is on screen and stops when it scrolls away.
 * A button pauses or plays it. With reduced motion it waits on its poster until someone presses play.
 */
export function WorkReel({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  // Once someone pauses it by hand, scrolling never starts it again.
  const held = useRef(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (calm) held.current = true
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !held.current) v.play().catch(() => {})
        else if (!e.isIntersecting) v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      held.current = false
      v.play().catch(() => {})
    } else {
      held.current = true
      v.pause()
    }
  }

  return (
    <div className={cn("group relative overflow-hidden rounded-3xl border border-ink/[0.09] bg-ink", className)}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block aspect-video w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause the ${label}` : `Play the ${label}`}
        className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-ink/70 text-ivory backdrop-blur transition-[background-color,transform] duration-300 hover:bg-ink active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {playing ? <Pause className="size-4" fill="currentColor" /> : <Play className="size-4 translate-x-px" fill="currentColor" />}
      </button>
    </div>
  )
}
