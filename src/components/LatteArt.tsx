import { useCallback, useEffect, useRef, type PointerEvent } from 'react'
import { SectionHeading } from './SectionHeading'

const SIZE = 600
type Point = { x: number; y: number }

/** Drag across the cup to pour milk into the crema. */
export function LatteArt() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const last = useRef<Point | null>(null)

  const clear = useCallback(() => {
    const c = canvas.current?.getContext('2d')
    if (!c) return
    c.clearRect(0, 0, SIZE, SIZE)
    const circle = (r: number, fill: string | CanvasGradient) => { c.beginPath(); c.arc(300, 300, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill() }
    circle(296, '#fbf7ee') // cup rim
    circle(262, '#d8cbb0')
    const crema = c.createRadialGradient(300, 300, 40, 300, 300, 252)
    crema.addColorStop(0, '#a9672f')
    crema.addColorStop(0.8, '#8a4c21')
    crema.addColorStop(1, '#5c3014')
    circle(252, crema)
  }, [])
  useEffect(clear, [clear])

  /** one soft drop of milk, kept inside the coffee */
  const drop = (x: number, y: number, r: number) => {
    const c = canvas.current!.getContext('2d')!
    c.save()
    c.beginPath(); c.arc(300, 300, 250, 0, Math.PI * 2); c.clip()
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(250,240,222,.85)')
    g.addColorStop(0.65, 'rgba(250,240,222,.55)')
    g.addColorStop(1, 'rgba(250,240,222,0)')
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
    c.restore()
  }

  const at = (e: PointerEvent<HTMLCanvasElement>): Point => {
    const box = e.currentTarget.getBoundingClientRect()
    return { x: ((e.clientX - box.left) / box.width) * SIZE, y: ((e.clientY - box.top) / box.height) * SIZE }
  }

  const pour = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!last.current) return
    const from = last.current
    const to = at(e)
    const dist = Math.hypot(to.x - from.x, to.y - from.y)
    const r = Math.max(14, 34 - dist * 0.5) // slow pour = wider stream
    for (let i = 0, n = Math.max(1, Math.ceil(dist / 5)); i < n; i++) {
      drop(from.x + ((to.x - from.x) * (i + 1)) / n, from.y + ((to.y - from.y) * (i + 1)) / n, r)
    }
    last.current = to
  }

  const heart = () => {
    clear()
    for (let t = 0; t < Math.PI * 2; t += 0.04) {
      for (const s of [0.25, 0.55, 0.85, 1]) {
        drop(300 + s * 10 * 16 * Math.sin(t) ** 3, 285 - s * 10 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)), 22)
      }
    }
  }

  const save = () => {
    const a = document.createElement('a')
    a.href = canvas.current!.toDataURL('image/png')
    a.download = 'my-latte-art.png'
    a.click()
  }

  const button = 'label min-h-12 border border-ivory/40 px-5 transition-colors hover:bg-ivory hover:text-espresso'

  return (
    <section id="pour" className="on-dark bg-espresso py-24 text-ivory md:py-36">
      <div className="gutter wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading label="Be the barista">Pour your own <em className="text-terracotta">latte art.</em></SectionHeading>
          <p className="mt-5 max-w-sm text-ivory/75">Press and drag across the cup to pour. Move slowly for a thick stream, quickly for fine lines.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={clear} className={button}>Fresh cup</button>
            <button type="button" onClick={heart} className={button}>Pour me a heart</button>
            <button type="button" onClick={save} className={button}>Save picture</button>
          </div>
        </div>
        <canvas
          ref={canvas} width={SIZE} height={SIZE}
          role="img" aria-label="A cup of coffee you can draw on with milk"
          className="mx-auto aspect-square w-full max-w-lg cursor-crosshair touch-none select-none"
          onPointerDown={(e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); pour(e) }}
          onPointerMove={pour}
          onPointerUp={() => { last.current = null }}
          onPointerCancel={() => { last.current = null }}
        />
      </div>
    </section>
  )
}
