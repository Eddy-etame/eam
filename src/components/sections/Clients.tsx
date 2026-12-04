import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { ClientMarks, type ClientMark } from '@/components/sections/ClientMarks'
import { clients } from '@/lib/clients'
import engraved from '@/lib/engraved.json'
import { getProject, categoryLabels } from '@/lib/projects'
import { localizedPath } from '@/lib/seo'
import { cn } from '@/lib/utils'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

const ENGRAVED = engraved as Record<string, number[]>

/**
 * "Ils nous font confiance" — the client marks, each a link to its case study.
 *
 * Public default (skin `cartes`): a calm, slow marquee of the logos in their
 * own colours on uniform white plaques. Pure-CSS loop; pauses on hover.
 *
 * Under review since 2026-12-04 (Eddy: « redone as engraved gold marks in the
 * site's blazon language … I want to see what that looks like »): two gold
 * skins, reachable with `?plaques=armorial` or `?plaques=frise`, rendered by
 * ClientMarks from engraving masks cut out of the clients' OWN logo files
 * (scripts/engrave-logos.py — nothing is redrawn). The skin he picks becomes
 * the default and the other two go.
 */
export function Clients({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.clients
  // Repeat the set so ONE half always overflows the widest viewport, then
  // duplicate that half → a seamless -50% loop with no trailing empty gap.
  const FILL = Math.max(2, Math.ceil(14 / Math.max(clients.length, 1)))
  const half = Array.from({ length: FILL }, () => clients).flat()
  const row = [...half, ...half]

  const marks: ClientMark[] = clients.flatMap((c) => {
    const key = c.logo.replace(/^.*\//, '').replace(/\.[a-z]+$/, '')
    const size = ENGRAVED[key]
    if (!size) return []
    const project = getProject(c.slug)
    return [
      {
        name: c.name,
        href: localizedPath(locale, `work/${c.slug}`),
        mask: `/logos/engraved/${key}.png`,
        ratio: Number((size[0] / size[1]).toFixed(4)),
        scale: size[2] ?? 1,
        caption: project ? `${categoryLabels[project.category][locale]} · ${project.year}` : '',
      },
    ]
  })

  return (
    <section data-plaques="cartes" className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1640px] px-6 md:px-12 lg:px-20">
        <Reveal className="max-w-3xl">
          <p className="text-mono-label text-gold/85">{t.eyebrow}</p>
          <h2 className="mt-5 text-3xl">{t.title}</h2>
        </Reveal>
      </div>

      <div className="eam-cards eam-marquee group relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] md:mt-16">
        <ul className="eam-marquee-track" style={{ animationDuration: `${half.length * 4.5}s` }}>
          {row.map((c, i) => {
            const announced = i < clients.length
            return (
              <li
                key={`${c.slug}-${i}`}
                className={cn('group/plaque pr-5', announced ? 'eam-client-unique' : 'eam-client-repeat')}
                aria-hidden={!announced}
              >
                <Link
                  href={localizedPath(locale, `work/${c.slug}`)}
                  tabIndex={announced ? undefined : -1}
                  aria-label={c.name}
                  className="flex h-28 w-52 items-center justify-center rounded-2xl bg-white px-8 shadow-[0_12px_34px_rgba(0,0,0,0.18)] ring-1 ring-black/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-gold/60 group-hover/plaque:-translate-y-1.5 group-hover/plaque:shadow-[0_24px_56px_rgba(0,0,0,0.26)] group-hover/plaque:ring-2 group-hover/plaque:ring-gold/60"
                >
                  <span className="relative block h-16 w-full opacity-90 transition-opacity duration-500 group-hover/plaque:opacity-100">
                    <Image
                      src={c.logo}
                      alt={c.name}
                      fill
                      sizes="208px"
                      className="object-contain"
                      unoptimized={c.vector}
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <ClientMarks marks={marks} legend={t.legend} labels={t.skins} />
    </section>
  )
}
