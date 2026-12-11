import * as React from "react"
import * as THREE from "three"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/*
 * 3D coins for the pricing page, adapted from the coin plan picker.
 * Each coin carries the Vektor mark in relief. Three pieces live here:
 *  - CoinStage: the WebGL canvas alone (one coin or a row of coins), used by every concept.
 *  - CoinPlanPicker: the full picker card (concept A).
 *  - VEKTOR_METALS: the three finishes, one per plan.
 */

/* ------------------------------------------ types ------------------------------------------ */

export interface CoinMetal {
  /** Polished outer ring */
  rim: string
  /** Satin inner face */
  face: string
  /** Raised emblem */
  emblem: string
  /** Soft light behind the coin */
  glow: string
}

export interface CoinPlan {
  id: string
  name: string
  /** Shown as written, e.g. "5,000" */
  price: string
  /** Small line under the price */
  priceNote?: string
  description?: string
  features?: string[]
  badge?: string
  cta?: string
  href?: string
  metal: CoinMetal
}

/* ------------------------------------------ metals ----------------------------------------- */

/** Launch: pale champagne gold. Business: the button gold. Commerce: ink coin with a gold mark. */
export const VEKTOR_METALS: Record<"champagne" | "gold" | "ink", CoinMetal> = {
  champagne: { rim: "#f3dfb4", face: "#b99a62", emblem: "#fff3d6", glow: "#f3d9a0" },
  gold: { rim: "#f8c45a", face: "#b97a12", emblem: "#ffe6a8", glow: "#f8a823" },
  ink: { rim: "#f2bd52", face: "#1a1712", emblem: "#f8b23a", glow: "#e8941a" },
}

/* ------------------------------------------ 3D bits ---------------------------------------- */

/** Warm studio lighting made in code, no image files. */
function makeEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = new THREE.Scene()
  env.background = new THREE.Color(0x221d15)
  const trash: Array<{ dispose: () => void }> = []
  const panel = (w: number, h: number, power: number, pos: [number, number, number], color = 0xffffff) => {
    const geo = new THREE.PlaneGeometry(w, h)
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(...pos)
    mesh.lookAt(0, 0, 0)
    env.add(mesh)
    trash.push(geo, mat)
  }
  panel(22, 12, 7, [0, 14, 4], 0xfff6e8) // overhead softbox
  panel(3, 16, 12, [-14, 2, 8], 0xffeccc) // warm strip, left
  panel(3, 16, 8, [14, 3, 7], 0xfff8ee) // soft strip, right
  panel(10, 7, 2.2, [-7, 5, 16]) // front fill
  panel(7, 6, 5, [8, 8, 15]) // front key
  panel(1, 12, 9, [1.5, 4, 17]) // thin strip for a crisp streak
  panel(26, 8, 2.6, [0, 6, -15], 0xffe2b0) // back rim
  panel(40, 40, 0.6, [0, -10, 0], 0xf6f2e9) // ivory floor bounce
  const target = pmrem.fromScene(env, 0.03)
  trash.forEach((t) => t.dispose())
  pmrem.dispose()
  return target
}

/**
 * The Vektor mark as solid shapes, on its own 100 x 100 grid: the open ring top left,
 * two strokes meeting at the bottom node, and the large node top right.
 */
function vektorShapes() {
  const shapes: THREE.Shape[] = []
  const disc = (x: number, y: number, r: number, hole = 0) => {
    const s = new THREE.Shape()
    s.absarc(x, y, r, 0, Math.PI * 2, false)
    if (hole) {
      const h = new THREE.Path()
      h.absarc(x, y, hole, 0, Math.PI * 2, true)
      s.holes.push(h)
    }
    shapes.push(s)
  }
  const stroke = (x1: number, y1: number, x2: number, y2: number, w: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const nx = (-(y2 - y1) / len) * (w / 2)
    const ny = ((x2 - x1) / len) * (w / 2)
    const s = new THREE.Shape()
    s.moveTo(x1 + nx, y1 + ny)
    s.lineTo(x2 + nx, y2 + ny)
    s.lineTo(x2 - nx, y2 - ny)
    s.lineTo(x1 - nx, y1 - ny)
    s.closePath()
    shapes.push(s)
  }
  // The left stroke stops at the ring's edge so the ring stays open, like the logo reads at small sizes.
  const a = Math.atan2(60, 30)
  stroke(20 + Math.cos(a) * 13, 20 + Math.sin(a) * 13, 50, 80, 11)
  stroke(80, 20, 50, 80, 11)
  disc(20, 20, 15, 7)
  disc(80, 20, 15)
  disc(50, 82, 15)
  return shapes
}

function emblemGeometry() {
  const shapes = vektorShapes()
  const scale = 1.12 / 95 // the mark spans about 95 units across
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.13 / scale,
    bevelEnabled: true,
    bevelThickness: 0.026 / scale,
    bevelSize: 0.018 / scale,
    bevelOffset: -0.01 / scale,
    bevelSegments: 5,
    curveSegments: 40,
  })
  geo.rotateX(Math.PI) // the grid is y-down, like SVG
  geo.scale(scale, scale, scale)
  geo.center()
  return geo
}

function glowTexture() {
  const size = 512
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const ctx = canvas.getContext("2d")!
  const c = size / 2
  const halo = ctx.createRadialGradient(c, c, 0, c, c, c)
  halo.addColorStop(0, "rgba(255,255,255,.9)")
  halo.addColorStop(0.3, "rgba(255,255,255,.42)")
  halo.addColorStop(0.55, "rgba(255,255,255,.1)")
  halo.addColorStop(0.8, "rgba(255,255,255,0)")
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Cross-section of the polished ring (radius, height), spun around the coin's axis.
const RIM_PROFILE: Array<[number, number]> = [
  [0.79, 0.05], [0.8, 0.084], [0.826, 0.108], [0.862, 0.116], [0.94, 0.116], [0.976, 0.105], [0.995, 0.08], [1, 0.044],
  [1, -0.044], [0.995, -0.08], [0.976, -0.105], [0.94, -0.116], [0.862, -0.116], [0.826, -0.108], [0.8, -0.084], [0.79, -0.05],
]

interface SceneLive {
  active: number
  spin: number
  pick: (index: number) => void
  step: (dir: number) => void
}

interface SceneOptions {
  /** How far the side coins sit left and right */
  spread: number
  /** How far back the side coins sit */
  depth: number
  /** 0 to 1, strength of the light behind the front coin */
  glow: number
  /** Whether the front coin leans toward the pointer */
  follow: boolean
  /** Whether a coin does a small wobble when the pointer reaches it */
  kick: boolean
}

function createScene(mount: HTMLDivElement, metals: CoinMetal[], live: SceneLive, opts: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const canvas = renderer.domElement
  canvas.style.cssText = "display:block;width:100%;height:100%;outline:none;touch-action:pan-y"
  mount.appendChild(canvas)

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const scene = new THREE.Scene()
  const envTarget = makeEnvironment(renderer)
  scene.environment = envTarget.texture
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60)
  camera.position.set(0, 0.15, 9)
  camera.lookAt(0, 0, 0)

  const key = new THREE.DirectionalLight(0xfff4e0, 1.6)
  key.position.set(-3, 5, 6)
  scene.add(key)
  const back = new THREE.PointLight(0xffffff, 20 * opts.glow, 9, 2)
  back.position.set(0, 0.1, -1.4)
  scene.add(back)

  const trash: Array<{ dispose: () => void }> = [envTarget]
  const keep = <T extends { dispose: () => void }>(item: T) => (trash.push(item), item)

  const rimGeo = keep(new THREE.LatheGeometry(RIM_PROFILE.map(([x, y]) => new THREE.Vector2(x, y)), 128))
  const faceGeo = keep(new THREE.CylinderGeometry(0.805, 0.805, 0.1, 96))
  const grooveGeo = keep(new THREE.TorusGeometry(0.69, 0.012, 12, 96))
  const hitGeo = keep(new THREE.CircleGeometry(1.08, 40))
  const hitMat = keep(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))
  const markGeo = keep(emblemGeometry())

  const count = metals.length
  const stepAngle = (Math.PI * 2) / Math.max(count, 3)

  const coins = metals.map((metal, index) => {
    const rimMat = keep(new THREE.MeshPhysicalMaterial({ color: metal.rim, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }))
    const faceMat = keep(new THREE.MeshPhysicalMaterial({ color: metal.face, metalness: metal.face === "#1a1712" ? 0.4 : 1, roughness: 0.46, clearcoat: metal.face === "#1a1712" ? 0.6 : 0 }))
    const emblemMat = keep(new THREE.MeshPhysicalMaterial({ color: metal.emblem, metalness: 0.9, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1 }))
    const group = new THREE.Group()
    const tilt = new THREE.Group()
    const spin = new THREE.Group()
    group.add(tilt)
    tilt.add(spin)
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.rotation.x = Math.PI / 2
    const face = new THREE.Mesh(faceGeo, faceMat)
    face.rotation.x = Math.PI / 2
    spin.add(rim, face)
    ;[1, -1].forEach((side) => {
      const groove = new THREE.Mesh(grooveGeo, rimMat)
      groove.position.z = side * 0.05
      spin.add(groove)
      const mark = new THREE.Mesh(markGeo, emblemMat)
      mark.position.z = side * 0.09
      if (side < 0) mark.rotation.y = Math.PI
      spin.add(mark)
    })
    const hit = new THREE.Mesh(hitGeo, hitMat)
    hit.userData.index = index
    group.add(hit)
    scene.add(group)
    return { group, tilt, spin, hit, mats: [rimMat, faceMat, emblemMat], spinAt: -10, kickAt: -10, hover: 0, glow: new THREE.Color(metal.glow) }
  })

  const glowMat = keep(new THREE.MeshBasicMaterial({ map: keep(glowTexture()), transparent: true, depthWrite: false, toneMapped: false, opacity: 0.6 * opts.glow }))
  const glow = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), glowMat)
  const GLOW = 6.2
  glow.position.set(0, 0, -3.2)
  glow.scale.setScalar(GLOW)
  glow.visible = opts.glow > 0
  scene.add(glow)

  /* ----- pointer ----- */
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2(0, 0)
  const pointer = { inside: false, downX: 0, downY: 0, down: false }
  let hovered = -1
  const hits = coins.map((c) => c.hit)
  const locate = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
  }
  const probe = () => {
    raycaster.setFromCamera(ndc, camera)
    const hit = raycaster.intersectObjects(hits, false)[0]
    return hit ? (hit.object.userData.index as number) : -1
  }
  const onMove = (e: PointerEvent) => {
    locate(e)
    pointer.inside = true
    const next = probe()
    if (next !== hovered) {
      hovered = next
      if (next >= 0 && opts.kick) coins[next].kickAt = elapsed
      canvas.style.cursor = next >= 0 ? "pointer" : ""
    }
  }
  const onLeave = () => {
    pointer.inside = false
    pointer.down = false
    hovered = -1
    canvas.style.cursor = ""
  }
  const onDown = (e: PointerEvent) => {
    locate(e)
    pointer.down = true
    pointer.downX = e.clientX
    pointer.downY = e.clientY
  }
  const onUp = (e: PointerEvent) => {
    if (!pointer.down) return
    pointer.down = false
    const dx = e.clientX - pointer.downX
    if (count > 1 && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - pointer.downY)) {
      live.step(dx < 0 ? 1 : -1)
      return
    }
    locate(e)
    const index = probe()
    if (index < 0) return
    if (index === live.active) coins[index].spinAt = elapsed
    else live.pick(index)
  }
  canvas.addEventListener("pointermove", onMove)
  canvas.addEventListener("pointerleave", onLeave)
  canvas.addEventListener("pointerdown", onDown)
  canvas.addEventListener("pointerup", onUp)
  canvas.addEventListener("pointercancel", onLeave)

  /* ----- loop ----- */
  let last = performance.now()
  let elapsed = 0
  let position = live.active
  let lastActive = live.active
  let lastSpin = live.spin
  let tiltX = 0
  let tiltY = 0
  let raf = 0
  let running = false
  const glowColor = coins[live.active]?.glow.clone() ?? new THREE.Color("#f8a823")

  const frame = () => {
    raf = requestAnimationFrame(frame)
    const time = performance.now()
    const dt = Math.min((time - last) / 1000, 0.05)
    last = time
    elapsed += dt
    const now = elapsed
    const ease = (k: number) => 1 - Math.exp(-dt * k)

    if (live.active !== lastActive) {
      lastActive = live.active
      if (coins[lastActive]) coins[lastActive].spinAt = now
    }
    if (live.spin !== lastSpin) {
      lastSpin = live.spin
      if (coins[lastActive]) coins[lastActive].spinAt = now
    }
    let diff = count > 1 ? (live.active - position) % count : 0
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    position += calm ? diff : diff * ease(5.2)
    const followOn = opts.follow && pointer.inside
    tiltX += ((followOn ? ndc.y : 0) - tiltX) * ease(6)
    tiltY += ((followOn ? ndc.x : 0) - tiltY) * ease(6)

    coins.forEach((coin, i) => {
      let d = count > 1 ? (i - position) % count : 0
      if (d > count / 2) d -= count
      if (d < -count / 2) d += count
      const angle = d * stepAngle
      const front = Math.max(0, 1 - Math.abs(d))
      coin.hover += ((hovered === i ? 1 : 0) - coin.hover) * ease(9)
      coin.group.position.set(Math.sin(angle) * opts.spread, Math.sin(now * 1.1 + i * 2.1) * 0.05 * (calm ? 0 : 1), (Math.cos(angle) - 1) * opts.depth)
      coin.group.scale.setScalar(1 + front * 0.2 + coin.hover * 0.05)
      coin.tilt.rotation.set(-0.14 - tiltX * 0.3 * front, -angle * 0.22 - 0.36 * front + tiltY * 0.38 * front, -0.12)
      const spinP = Math.min(1, (now - coin.spinAt) / 1.15)
      const spin = calm ? 0 : (1 - Math.pow(1 - spinP, 3)) * Math.PI * 2
      const kickP = Math.min(1, (now - coin.kickAt) / 0.7)
      const kick = calm ? 0 : Math.sin(kickP * Math.PI * 2) * (1 - kickP) * 0.4
      coin.spin.rotation.y = spin + kick + Math.sin(now * 0.8 + i) * 0.14 * front * (calm ? 0 : 1)
      coin.spin.rotation.x = Math.cos(now * 0.65 + i) * 0.05 * front * (calm ? 0 : 1)
      const power = 0.55 + front * 0.6 + coin.hover * 0.18
      coin.mats.forEach((mat) => (mat.envMapIntensity = power))
    })

    const target = coins[live.active]?.glow
    if (target) glowColor.lerp(target, ease(4))
    glowMat.color.copy(glowColor)
    glow.scale.setScalar(GLOW + Math.sin(now * 1.7) * 0.18 * (calm ? 0 : 1))
    back.color.copy(glowColor)
    renderer.render(scene, camera)
  }
  const start = () => {
    if (running) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
  }

  const resize = () => {
    const w = mount.clientWidth || 1
    const h = mount.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(mount)
  resize()
  // Draw only while the coins are on screen
  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { threshold: 0.05 })
  io.observe(mount)
  start()

  return () => {
    stop()
    ro.disconnect()
    io.disconnect()
    canvas.removeEventListener("pointermove", onMove)
    canvas.removeEventListener("pointerleave", onLeave)
    canvas.removeEventListener("pointerdown", onDown)
    canvas.removeEventListener("pointerup", onUp)
    canvas.removeEventListener("pointercancel", onLeave)
    trash.forEach((t) => t.dispose())
    renderer.dispose()
    canvas.remove()
  }
}

/* ---------------------------------------- CoinStage ---------------------------------------- */

export interface CoinStageProps {
  metals: CoinMetal[]
  /** Which coin is in front */
  active?: number
  onPick?: (index: number) => void
  /** Change this number to make the front coin spin once */
  spin?: number
  spread?: number
  depth?: number
  glow?: number
  follow?: boolean
  kick?: boolean
  className?: string
  style?: React.CSSProperties
}

/** The 3D coins alone. Falls back to flat drawn coins when WebGL is not available. */
export function CoinStage({ metals, active = 0, onPick, spin = 0, spread = 2.95, depth = 1.5, glow = 1, follow = true, kick = true, className, style }: CoinStageProps) {
  const mount = React.useRef<HTMLDivElement>(null)
  const [failed, setFailed] = React.useState(false)
  const count = metals.length
  const live = React.useRef<SceneLive>({ active, spin, pick: () => {}, step: () => {} })
  live.current.active = active
  live.current.spin = spin
  live.current.pick = (i) => onPick?.(i)
  live.current.step = (dir) => onPick?.((active + dir + count) % count)

  const signature = metals.map((m) => Object.values(m).join(",")).join(";") + `|${spread}|${depth}|${glow}|${follow}|${kick}`
  React.useEffect(() => {
    const el = mount.current
    if (!el || !count) return
    try {
      return createScene(el, metals, live.current, { spread, depth, glow, follow, kick })
    } catch {
      setFailed(true)
    }
    // rebuilt only when the finishes or layout options change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  return (
    <div className={cn("relative", className)} style={style} aria-hidden>
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center gap-4">
          {metals.map((m, i) => (
            <span
              key={i}
              className="rounded-full transition-transform duration-500"
              style={{
                width: i === active ? 120 : 76,
                height: i === active ? 120 : 76,
                background: `radial-gradient(circle at 32% 28%, #fff, ${m.rim} 38%, ${m.face} 100%)`,
                boxShadow: `0 0 0 5px color-mix(in srgb, ${m.rim} 60%, transparent)`,
              }}
            />
          ))}
        </div>
      ) : (
        <div ref={mount} className="absolute inset-0" />
      )}
    </div>
  )
}

/* ------------------------------------- CoinPlanPicker (A) ---------------------------------- */

const STYLES = `
.cpp-rise { animation: cpp-rise .5s cubic-bezier(.22, 1, .36, 1) both; }
@keyframes cpp-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .cpp-rise { animation: none !important; } }
`

export interface CoinPlanPickerProps {
  plans: CoinPlan[]
  currency?: string
  eyebrow?: string
  footnote?: string
  defaultValue?: string
  className?: string
  /** Render the main action as a link */
  renderCta?: (plan: CoinPlan, className: string) => React.ReactNode
}

export function CoinPlanPicker({ plans, currency = "LKR", eyebrow = "Choose your plan", footnote, defaultValue, className, renderCta }: CoinPlanPickerProps) {
  const [current, setCurrent] = React.useState(defaultValue ?? plans[Math.min(1, plans.length - 1)]?.id)
  const activeIndex = Math.max(0, plans.findIndex((p) => p.id === current))
  const plan = plans[activeIndex]
  const choose = (index: number) => setCurrent(plans[(index + plans.length) % plans.length].id)

  const onKeys = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0
    if (!dir) return
    e.preventDefault()
    choose(activeIndex + dir)
    const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>("[role='radio']")
    buttons[(activeIndex + dir + plans.length) % plans.length]?.focus()
  }
  if (!plan) return null

  return (
    <div className={cn("relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[32px] border border-ink/[0.09] bg-card p-5 text-ink shadow-[0_40px_80px_-48px_#5a370066] min-[400px]:p-6", className)}>
      <style>{STYLES}</style>
      <div className="text-center">
        <p className="text-sm font-semibold text-umber">{eyebrow}</p>
        <div className="mx-auto mt-1 flex w-fit items-center gap-2.5">
          <h2 key={plan.id} className="cpp-rise text-4xl font-extrabold leading-none tracking-[-0.03em]">
            {plan.name}
          </h2>
          {plan.badge && <span className="rounded-lg border border-gold-edge bg-gold px-2.5 py-1 text-xs font-bold text-gold-ink">{plan.badge}</span>}
        </div>
      </div>

      <CoinStage metals={plans.map((p) => p.metal)} active={activeIndex} onPick={choose} className="-mx-5 mt-1 min-[400px]:-mx-6" style={{ aspectRatio: "4 / 3" }} />

      <div role="radiogroup" aria-label={eyebrow} onKeyDown={onKeys} className="relative grid rounded-2xl bg-linen p-1" style={{ gridTemplateColumns: `repeat(${plans.length}, minmax(0, 1fr))` }}>
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1 top-1 rounded-xl bg-card shadow-[0_1px_4px_#3a2a0f2e] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: 4, width: `calc((100% - 8px) / ${plans.length})`, transform: `translateX(${activeIndex * 100}%)` }}
        />
        {plans.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={i === activeIndex}
            tabIndex={i === activeIndex ? 0 : -1}
            onClick={() => choose(i)}
            className={cn(
              "relative z-10 flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring",
              i === activeIndex ? "text-ink" : "text-umber hover:text-ink",
            )}
          >
            <span className="size-2.5 rounded-full" style={{ background: `linear-gradient(135deg, #fff, ${p.metal.rim} 45%, ${p.metal.face})` }} />
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-3xl bg-linen/70 p-5">
        <div key={plan.id} className="cpp-rise">
          <p className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-umber">{currency}</span>
            <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums">{plan.price}</span>
          </p>
          {plan.priceNote && <p className="mt-1 text-sm font-semibold text-umber">{plan.priceNote}</p>}
          {plan.description && <p className="mt-3 text-[15px] font-medium leading-snug text-umber">{plan.description}</p>}
        </div>
        {plan.features && (
          <ul key={`${plan.id}-f`} className="mt-4 grid gap-2.5">
            {plan.features.map((f, i) => (
              <li key={f} className="cpp-rise flex gap-2.5 text-[15px] font-medium text-umber" style={{ animationDelay: `${60 + i * 45}ms` }}>
                <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={3} />
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>

      {renderCta?.(plan, "mt-4 h-12 w-full rounded-xl font-bold")}
      {footnote && <p className="mt-3 text-center text-sm font-medium text-umber">{footnote}</p>}
    </div>
  )
}

export default CoinPlanPicker
