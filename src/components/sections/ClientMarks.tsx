'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

export interface ClientMark {
  name: string
  href: string
  /** Engraving mask (public path): white, alpha = how much gold. */
  mask: string
  /** Width / height of the mask. */
  ratio: number
  /** Height factor that evens the marks' visual weight. */
  scale: number
  /** Trade and year, read from the registry. */
  caption: string
}

const REST = 0.32
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
/** 1 at the light, 0 one radius away, eased. */
const falloff = (distance: number, radius: number) => {
  const t = clamp(1 - distance / radius)
  return t * t * (3 - 2 * t)
}

/**
 * The armorial of client marks. One light crosses it: on a fine pointer it is
 * the pointer; without one (a phone) it reads the roll once, in reading
 * order, as the section crosses the screen. The mark under the light is
 * polished and named in the legend — its name, then its trade and year.
 *
 * Without script, and under reduced motion, nothing travels: the marks rest
 * in antique gold, every one is a link to its case study, and hover or focus
 * polishes the mark and (with script) names it.
 */
export function ClientMarks({ marks, legend }: { marks: ClientMark[]; legend: string }) {
  const field = useRef<HTMLDivElement>(null)
  const legendRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const root = field.current
    if (!root) return
    const els = Array.from(root.querySelectorAll<HTMLElement>('.eam-mark'))
    const setLegend = (i: number) => {
      const p = legendRef.current
      if (!p) return
      const m = i >= 0 ? marks[i] : null
      const [first, second] = Array.from(p.children)
      if (first) first.textContent = m ? m.name : legend
      if (second) second.textContent = m ? m.caption : ''
      p.toggleAttribute('data-lit', !!m)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const over = (e: Event) => setLegend(els.indexOf((e.target as HTMLElement).closest('.eam-mark') as HTMLElement))
      const out = () => setLegend(-1)
      root.addEventListener('pointerover', over)
      root.addEventListener('focusin', over)
      root.addEventListener('pointerleave', out)
      root.addEventListener('focusout', out)
      return () => {
        root.removeEventListener('pointerover', over)
        root.removeEventListener('focusin', over)
        root.removeEventListener('pointerleave', out)
        root.removeEventListener('focusout', out)
      }
    }

    root.classList.add('is-lamp')
    const values = els.map(() => REST)
    let raf = 0
    let visible = false
    let pointer: { x: number; y: number } | null = null
    let focused = -1
    let peak = -2

    const frame = () => {
      raf = 0
      if (!visible) return
      const box = root.getBoundingClientRect()
      const targets = els.map(() => 0)
      if (focused >= 0) {
        // Keyboard: the light is on the focused mark, nowhere else.
        targets[focused] = 1
      } else if (pointer) {
        els.forEach((el, i) => {
          const r = el.getBoundingClientRect()
          targets[i] = falloff(Math.hypot(r.left + r.width / 2 - pointer!.x, r.top + r.height / 2 - pointer!.y), 230)
        })
      } else {
        const vh = window.innerHeight
        const s = clamp((vh * 0.88 - box.top) / (vh * 0.7 + box.height)) * (els.length + 1.5) - 1.2
        els.forEach((_, i) => {
          targets[i] = falloff(Math.abs(i - s), 1.9)
        })
      }
      let best = -1
      let bestValue = 0.5
      let moving = false
      els.forEach((el, i) => {
        const next = values[i] + (REST + targets[i] * (1 - REST) - values[i]) * 0.16
        if (Math.abs(next - values[i]) > 0.002) {
          values[i] = next
          el.style.setProperty('--lit', next.toFixed(3))
          moving = true
        }
        if (targets[i] > bestValue) {
          bestValue = targets[i]
          best = i
        }
      })
      if (best !== peak) {
        peak = best
        setLegend(best)
      }
      if (moving) raf = requestAnimationFrame(frame)
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) ask()
      },
      { rootMargin: '10% 0px' },
    )
    io.observe(root)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      pointer = { x: e.clientX, y: e.clientY }
      ask()
    }
    const leave = () => {
      pointer = null
      ask()
    }
    const focusIn = (e: FocusEvent) => {
      const mark = (e.target as HTMLElement).closest<HTMLElement>('.eam-mark')
      focused = mark && mark.matches(':focus-visible') ? els.indexOf(mark) : -1
      ask()
    }
    const focusOut = () => {
      focused = -1
      ask()
    }
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', leave)
    root.addEventListener('focusin', focusIn)
    root.addEventListener('focusout', focusOut)
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('focusin', focusIn)
      root.removeEventListener('focusout', focusOut)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
      root.classList.remove('is-lamp')
      els.forEach((el) => el.style.removeProperty('--lit'))
    }
  }, [marks, legend])

  return (
    <div ref={field} className="eam-marks-field">
      <div className="eam-frame eam-marks-viewport">
        <ul className="eam-marks-list">
          {marks.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                aria-label={m.name}
                className="eam-mark"
                style={{ ['--m' as string]: `url(${m.mask})`, ['--ar' as string]: m.ratio, ['--k' as string]: m.scale }}
              >
                <i aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p ref={legendRef} className="eam-marks-legend text-mono-label" aria-hidden>
        <span>{legend}</span>
        <span />
      </p>
    </div>
  )
}
