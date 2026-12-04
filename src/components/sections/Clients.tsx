import { Reveal } from '@/components/ui/Reveal'
import { ClientMarks, type ClientMark } from '@/components/sections/ClientMarks'
import { clients } from '@/lib/clients'
import engraved from '@/lib/engraved.json'
import { getProject, categoryLabels } from '@/lib/projects'
import { localizedPath } from '@/lib/seo'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

const ENGRAVED = engraved as Record<string, number[]>

/**
 * "Ils nous font confiance" — the client marks, each a link to its case study.
 *
 * An armorial: the marks are struck in the site's gold straight into the
 * ground, in rows, inside a hairline frame. Eddy's choice (2026-12-04) over
 * the white plaques this section used to carry and over a drifting frieze.
 * Every mark is cut from the client's OWN logo file by
 * scripts/engrave-logos.py (public/logos/engraved + src/lib/engraved.json) —
 * nothing is redrawn; a client added to src/lib/clients.ts appears here once
 * that script has run.
 */
export function Clients({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.clients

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
    <section className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1640px] px-6 md:px-12 lg:px-20">
        <Reveal className="max-w-3xl">
          <p className="text-mono-label text-gold/85">{t.eyebrow}</p>
          <h2 className="mt-5 text-3xl">{t.title}</h2>
        </Reveal>
      </div>

      <ClientMarks marks={marks} legend={t.legend} />
    </section>
  )
}
