import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { buildMetadata, absoluteUrl, localizedPath } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { breadcrumbSchema, offersSchema, organizationSchema } from '@/lib/schema'
import { servicePages } from '@/lib/services-pages'
import { PricingBands } from '@/components/sections/PricingBands'
import { ConversionBand } from '@/components/ui/ConversionBand'
import { Reveal } from '@/components/ui/Reveal'
import { PageEntrance } from '@/components/ui/PageEntrance'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  return buildMetadata({
    locale,
    title: dict.servicesPage.hub.metaTitle,
    description: dict.servicesPage.hub.metaDescription,
    path: 'services',
  })
}

/**
 * Services hub — the commercial index: the four offers, said ONCE.
 *
 * Until 2026-12-04 this page listed the offers twice and the two lists
 * disagreed (four cards, then four « devis » bands with « immersif &
 * identité » in place of the rebuild). It is now one roll of four rows, the
 * registre's own grammar: a numeral, the offer and what the client gains,
 * what it contains (with its option, for the showcase site), its terms and
 * its two ways out — the whole row leads to the offer's page, the quote link
 * to the form. On a wide screen the four rows hold in one view.
 */
export default async function ServicesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)
  const hub = dict.servicesPage.hub
  const sp = dict.servicesPage
  const contact = localizedPath(locale, 'contact')

  return (
    <main id="content" className="px-6 pb-28 pt-36 md:px-12 md:pt-44 lg:px-20">
      <JsonLd
        data={[
          organizationSchema(locale, hub.metaDescription),
          offersSchema(locale),
          breadcrumbSchema([
            { name: dict.nav.home, url: absoluteUrl(localizedPath(locale)) },
            { name: dict.nav.services, url: absoluteUrl(localizedPath(locale, 'services')) },
          ]),
        ]}
      />
      <div className="mx-auto max-w-[1640px]">
        <header className="max-w-3xl">
          <PageEntrance>
            <p data-pe="eyebrow" className="text-mono-label text-gold/85">{hub.eyebrow}</p>
            <h1 data-pe="title" className="mt-5 text-4xl">{hub.title}</h1>
            <p data-pe="lead" className="mt-6 text-lg leading-relaxed text-muted">{hub.lead}</p>
          </PageEntrance>
        </header>

        <ol className="mt-14 border-b border-line">
          {servicePages.map((page, i) => {
            const href = localizedPath(locale, `services/${page.slug}`)
            return (
              <li key={page.slug}>
                <Reveal delay={i * 70}>
                  {/* One row, two ways out: the title link is stretched over
                      the whole row (the offer's page); the option and the
                      quote links sit above it. No link is nested in another.
                      svc-card: the row's top hairline draws itself in gold. */}
                  <article className="svc-card group relative grid gap-y-7 border-t border-line py-10 lg:grid-cols-[3rem_minmax(0,1.15fr)_minmax(0,1.2fr)_16rem] lg:gap-x-12 lg:py-11 xl:gap-x-16">
                    <span aria-hidden className="text-mono-label tabular-nums text-faint lg:pt-3">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <h2 className="font-display text-2xl leading-[1.08] text-ink transition-colors duration-300 group-hover:text-gold lg:text-xl">
                        <Link
                          href={href}
                          data-cursor="voir"
                          className="outline-none after:absolute after:inset-0 focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold"
                        >
                          {page.name[locale]}
                        </Link>
                      </h2>
                      <p className="mt-3 max-w-md leading-relaxed text-muted">{page.h1[locale]}</p>
                    </div>

                    <div className="lg:pt-2">
                      <ul className="space-y-2.5">
                        {page.includes.map((line) => (
                          <li key={line.fr} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                            <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                            {line[locale]}
                          </li>
                        ))}
                      </ul>
                      {page.option && (
                        <Link
                          href={`${href}#${page.option.anchor}`}
                          className="eam-frame group/option relative z-10 mt-7 block max-w-md px-5 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                        >
                          <span className="text-mono-label block text-gold/85">{dict.pricing.option}</span>
                          <span className="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                            <span className="foil font-display text-xl leading-none">{page.option.name[locale]}</span>
                            <span className="text-sm leading-relaxed text-muted transition-colors duration-300 group-hover/option:text-ink">
                              {page.option.sub[locale]}
                            </span>
                          </span>
                        </Link>
                      )}
                    </div>

                    <div className="flex flex-col gap-y-4 lg:items-end lg:pt-2 lg:text-right">
                      {page.price ? (
                        <p>
                          <span className="text-mono-label block text-faint">{sp.floorLabel}</span>
                          <span className="foil mt-1.5 block w-fit whitespace-nowrap font-display text-[1.75rem] leading-none lg:ml-auto">
                            {page.price[locale]}
                          </span>
                        </p>
                      ) : (
                        <p className="text-mono-label whitespace-nowrap text-faint">{sp.hubQuote}</p>
                      )}
                      <p className="flex flex-wrap items-center gap-x-6 gap-y-3.5 lg:flex-col lg:items-end">
                        <a
                          href={`${contact}?sujet=${page.sujet}#devis`}
                          data-sujet={page.sujet}
                          aria-label={`${dict.pricing.cta} — ${page.name[locale]}`}
                          className="text-mono-label relative z-10 text-muted underline decoration-line-strong underline-offset-[6px] transition-colors duration-300 hover:text-ink hover:decoration-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                        >
                          {dict.pricing.cta}
                        </a>
                        <span aria-hidden className="text-mono-label inline-flex items-center gap-2 text-gold">
                          {sp.offerCta}
                          <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                        </span>
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>

        {/* How a price is reached, the maintenance line, what sits outside
            the four — in words only: the list is above. */}
        <PricingBands locale={locale} dict={dict} doors={false} />

        <div className="mt-20">
          <ConversionBand locale={locale} dict={dict} variant="registre" />
        </div>
      </div>
    </main>
  )
}
