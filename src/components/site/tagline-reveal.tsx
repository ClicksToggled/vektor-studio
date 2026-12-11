import { useEffect, useRef } from "react"

import { Wrap } from "@/components/site/parts"

type Props = {
  /** Each entry is one line of the statement; lines break where the thought breaks. */
  lines: string[]
}

/**
 * A large statement whose words light up one at a time, in reading order, as it scrolls up the screen.
 * One scroll listener, throttled through requestAnimationFrame. With reduced motion the text is shown in full at once.
 */
export function TaglineReveal({ lines }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = [...el.querySelectorAll<HTMLSpanElement>("[data-word]")]
    // Words only ever light up; scrolling back up leaves them lit.
    let lit = 0
    const show = (n: number) => {
      if (n <= lit) return
      lit = n
      words.forEach((w, i) => w.toggleAttribute("data-on", i < n))
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(words.length)
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = innerHeight
      // Words start lighting when the top of the text reaches 80% down the screen and are all lit
      // by the time it reaches 35%, so the last word lands while the whole block is in view.
      const start = vh * 0.8
      const end = vh * 0.35
      const progress = (start - r.top) / (start - end)
      show(Math.round(Math.min(1, Math.max(0, progress)) * words.length))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
    }
  }, [lines])

  let n = 0
  return (
    <section aria-label="What we do" className="py-24 md:py-40">
      <Wrap>
        <p
          ref={ref}
          className="text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink [text-wrap:balance] md:text-6xl lg:text-7xl"
        >
          {lines.map((line, li) => (
            <span key={li} className="block">
              {line.split(" ").map((word, wi) => (
                <span key={wi}>
                  <span
                    data-word={n++}
                    className="opacity-25 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[on]:opacity-100"
                  >
                    {word}
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
      </Wrap>
    </section>
  )
}
