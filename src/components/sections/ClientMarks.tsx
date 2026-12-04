'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ScrollTrigger } from '@/lib/gsap'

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

const SKINS = ['cartes', 'armorial', 'frise'] as const
type Skin = (typeof SKINS)[number]

const subscribeNever = () => () => {}
/** The skin asked for in the address (`?plaques=`), read once the page is in a browser. */
const askedSkin = (): Skin | null => {
  const asked = new URLSearchParams(window.location.search).get('plaques')
  return asked && (SKINS as readonly string[]).includes(asked) ? (asked as Skin) : null
}

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
/** 1 at the light, 0 one radius away, eased. */
const falloff = (distance: number, radius: number) => {
  const t = clamp(1 - distance / radius)
  return t * t * (3 - 2 * t)
}

/**
 * The client marks, struck in the site's gold straight into the ground — no
 * cards. One light crosses them: on a fine pointer it is the pointer, on a
 * phone it is the scroll (armorial) or the centre of the line (frise). The
 * mark under the light is polished and named in the legend; every mark is a
 * link to its case study with or without the light.
 *
 * Three skins live side by side while Eddy chooses (2026-12-04): the white
 * cards stay the public default; `?plaques=armorial` or `?plaques=frise`
 * shows a gold skin and a small switcher. Under reduced motion nothing
 * travels: marks rest in antique gold and answer hover and focus.
 */
export function ClientMarks({ marks, legend, labels }: { marks: ClientMark[]; legend: string; labels: Record<Skin, string> }) {
  const field = useRef<HTMLDivElement>(null)
  const legendRef = useRef<HTMLParagraphElement>(null)
  // The address decides first (no state set in an effect); the switcher overrides it.
  const asked = useSyncExternalStore(subscribeNever, askedSkin, () => null)
  const [chosen, setSkin] = useState<Skin | null>(null)
  const skin = chosen ?? asked

  useEffect(() => {
    const section = field.current?.closest('section')
    if (!section || !skin) return
    section.setAttribute('data-plaques', skin)
    // A skin changes the section's height after the page measured itself: the
    // chapter palettes and the pinned rail below must measure again, or the
    // next chapter's steel arrives while the gold is still on screen.
    const remeasure = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(remeasure)
      section.setAttribute('data-plaques', 'cartes')
    }
  }, [skin])

  // The light.
  useEffect(() => {
    const root = field.current
    if (!root || !skin || skin === 'cartes') return
    const els = Array.from(root.querySelectorAll<HTMLElement>('.eam-mark'))
    const setLegend = (i: number) => {
      const p = legendRef.current
      if (!p) return
      const m = i >= 0 ? marks[i % marks.length] : null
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
    const values = els.map(() => 0.32)
    let raf = 0
    let visible = false
    let pointer: { x: number; y: number } | null = null
    let peak = -2

    const frame = () => {
      raf = 0
      if (!visible) return
      const box = root.getBoundingClientRect()
      const rects = els.map((el) => el.getBoundingClientRect())
      const targets = els.map(() => 0)
      if (pointer) {
        const radius = skin === 'frise' ? 190 : 230
        rects.forEach((r, i) => {
          targets[i] = falloff(Math.hypot(r.left + r.width / 2 - pointer!.x, r.top + r.height / 2 - pointer!.y), radius)
        })
      } else if (skin === 'frise') {
        const cx = box.left + box.width / 2
        rects.forEach((r, i) => {
          targets[i] = falloff(Math.abs(r.left + r.width / 2 - cx), Math.max(150, box.width * 0.2))
        })
      } else {
        // Armorial: the light reads the roll once, in reading order, as the
        // section crosses the screen.
        const vh = window.innerHeight
        const s = clamp((vh * 0.88 - box.top) / (vh * 0.7 + box.height)) * (marks.length + 1.5) - 1.2
        els.forEach((_, i) => {
          targets[i] = i < marks.length ? falloff(Math.abs(i - s), 1.9) : 0
        })
      }
      let best = -1
      let bestValue = 0.5
      let moving = false
      els.forEach((el, i) => {
        const next = values[i] + (0.32 + targets[i] * 0.68 - values[i]) * 0.16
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
      if (moving || skin === 'frise') raf = requestAnimationFrame(frame)
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) ask()
    }, { rootMargin: '10% 0px' })
    io.observe(root)
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const move = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY }
      ask()
    }
    const leave = () => {
      pointer = null
      ask()
    }
    if (fine) {
      root.addEventListener('pointermove', move)
      root.addEventListener('pointerleave', leave)
    }
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
      root.classList.remove('is-lamp')
      els.forEach((el) => el.style.removeProperty('--lit'))
    }
  }, [skin, marks, legend])

  const choose = (next: Skin) => {
    setSkin(next)
    const url = new URL(window.location.href)
    url.searchParams.set('plaques', next)
    window.history.replaceState(null, '', url)
  }

  // The frise needs the set twice for a seamless loop; the armorial hides the copy.
  const row = [...marks, ...marks]

  return (
    <div ref={field} className="eam-marks-field">
      {skin && (
        <div className="eam-marks-switch text-mono-label" role="group" aria-label="Plaques">
          {SKINS.map((s) => (
            <button key={s} type="button" aria-pressed={skin === s} onClick={() => choose(s)}>
              {labels[s]}
            </button>
          ))}
        </div>
      )}
      <div className="eam-marks-viewport">
        <ul className="eam-marks-list" style={{ ['--frise-d' as string]: `${marks.length * 5.2}s` }}>
          {row.map((m, i) => {
            const announced = i < marks.length
            return (
              <li key={`${m.href}-${i}`} className={announced ? undefined : 'eam-mark-repeat'} aria-hidden={!announced}>
                <Link
                  href={m.href}
                  aria-label={m.name}
                  tabIndex={announced ? undefined : -1}
                  className="eam-mark"
                  style={{ ['--m' as string]: `url(${m.mask})`, ['--ar' as string]: m.ratio, ['--k' as string]: m.scale }}
                >
                  <i aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
      <p ref={legendRef} className="eam-marks-legend text-mono-label" aria-hidden>
        <span>{legend}</span>
        <span />
      </p>
    </div>
  )
}
