import { siteConfig } from '@/lib/site.config'
import { absoluteUrl, localizedPath } from '@/lib/seo'
import { team } from '@/lib/team'
import type { Locale } from '@/i18n/config'
import { visitUrl, type Project } from '@/lib/projects'
import { servicePages, type ServicePage } from '@/lib/services-pages'

/** Stable @id anchors so nodes can reference each other across the graph. */
const ORG_ID = `${siteConfig.url}/#organization`
const WEBSITE_ID = `${siteConfig.url}/#website`
const MICRODIDACT_ID = 'https://microdidact.com/#organization'

/** Microdidact — the Toulouse agency where the founders built 16 of the
 *  portfolio projects. Modeled as alumniOf/sourceOrganization ONLY (public
 *  record); never as a parent/subsidiary of EAM. */
const MICRODIDACT_ORG = {
  '@type': 'Organization',
  '@id': MICRODIDACT_ID,
  name: 'Microdidact',
  url: 'https://microdidact.com/',
  address: { '@type': 'PostalAddress', addressLocality: 'Toulouse', addressCountry: 'FR' },
} as const

type Json = Record<string, unknown>

const inLanguage = (locale: Locale) => (locale === 'fr' ? 'fr-FR' : 'en-US')

function sameAs(): string[] {
  return Object.values(siteConfig.social as Record<string, string>).filter((v) => v.length > 0)
}

/** Organization — founders, expertise and area served power entity recognition. */
export function organizationSchema(locale: Locale, description: string): Json {
  const links = sameAs()
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.founders.join(' '),
    url: absoluteUrl(localizedPath(locale)),
    // contactPoint lets agents verify legitimacy and answer contact queries:
    // the contact form is the channel (no address is published — the form
    // routes the message). No PostalAddress either: the HQ address is
    // deliberately unpublished (see site.config.ts) — never fabricate one.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: absoluteUrl(localizedPath(locale, 'contact')),
      availableLanguage: ['French', 'English'],
    },
    logo: absoluteUrl('/logo-eam-square.png'),
    image: absoluteUrl('/logo-eam-navy.jpg'),
    description,
    foundingDate: String(siteConfig.founded),
    // Full founder Person nodes (embedded so they resolve on every page the Org appears).
    founder: team.map((m) => ({
      '@type': 'Person',
      '@id': `${siteConfig.url}/#person-${m.id}`,
      name: `${m.first} ${m.surname}`.trim(),
      jobTitle: m.role[locale],
      ...(m.image ? { image: absoluteUrl(m.image) } : {}),
      alumniOf: MICRODIDACT_ORG,
    })),
    knowsAbout: [
      'Web design',
      'Web development',
      'Next.js',
      'SEO',
      'Generative Engine Optimization',
      'Branding',
      'E-commerce',
      'Progressive Web Apps',
      'Business applications',
    ],
    areaServed: siteConfig.location.areaServed[locale].map((name) => ({ '@type': 'Place', name })),
    ...(links.length ? { sameAs: links } : {}),
  }
}

/**
 * One offer as a Service node — from the single list in services-pages.ts.
 * The public figure (the SEO & GEO retainer) is machine-readable; an offer
 * without one points at the free quote. The option that lives inside an
 * offer (Signature, in the showcase site) is its own small catalogue.
 */
function serviceNode(locale: Locale, page: ServicePage): Json {
  const url = absoluteUrl(localizedPath(locale, `services/${page.slug}`))
  const quoteUrl = `${absoluteUrl(localizedPath(locale, 'contact'))}?sujet=${page.sujet}`
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.name[locale],
    description: page.lead[locale],
    serviceType: page.name[locale],
    url,
    provider: { '@id': ORG_ID },
    areaServed: siteConfig.location.areaServed[locale].map((name) => ({ '@type': 'Place', name })),
    offers: {
      '@type': 'Offer',
      url: quoteUrl,
      ...(page.priceEur
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              // "from": the figure is the floor of the monthly retainer.
              price: page.priceEur,
              minPrice: page.priceEur,
              priceCurrency: 'EUR',
              unitCode: 'MON',
              unitText: locale === 'fr' ? 'mois' : 'month',
              valueAddedTaxIncluded: false,
            },
          }
        : {}),
    },
    ...(page.option
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: locale === 'fr' ? 'Options' : 'Options',
            itemListElement: [
              {
                '@type': 'Offer',
                url: `${absoluteUrl(localizedPath(locale, 'contact'))}?sujet=${page.option.sujet}`,
                itemOffered: {
                  '@type': 'Service',
                  '@id': `${url}#${page.option.anchor}`,
                  name: `${page.option.name[locale]} — ${page.option.sub[locale]}`,
                  description: page.option.lead[locale],
                  url: `${url}#${page.option.anchor}`,
                  provider: { '@id': ORG_ID },
                },
              },
            ],
          },
        }
      : {}),
  }
}

/** The landing page of one offer. */
export function serviceOfferSchema(locale: Locale, page: ServicePage): Json {
  return { '@context': 'https://schema.org', ...serviceNode(locale, page) }
}

/** The catalogue — exactly the four offers, in the order every page shows them. */
export function offersSchema(locale: Locale): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${siteConfig.url}/#offers`,
    name: siteConfig.name,
    url: absoluteUrl(localizedPath(locale, 'services')),
    numberOfItems: servicePages.length,
    itemListElement: servicePages.map((page, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: serviceNode(locale, page),
    })),
  }
}

export function websiteSchema(locale: Locale, description: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absoluteUrl(localizedPath(locale)),
    name: siteConfig.name,
    description,
    inLanguage: inLanguage(locale),
    publisher: { '@id': ORG_ID },
  }
}

/** FAQPage — the highest-leverage schema for AI Overviews + answer engines. */
export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** CollectionPage — binds a set of case studies to their index/world page. */
export function collectionPageSchema(
  locale: Locale,
  opts: { name: string; description: string; path: string; slugs: string[] },
): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl(localizedPath(locale, opts.path))}#collection`,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(localizedPath(locale, opts.path)),
    inLanguage: inLanguage(locale),
    isPartOf: { '@id': WEBSITE_ID },
    hasPart: opts.slugs.map((slug) => ({
      '@id': `${absoluteUrl(localizedPath(locale, `work/${slug}`))}#work`,
    })),
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/** CreativeWork per case study. Internal projects point at the portfolio page. */
export function creativeWorkSchema(project: Project, locale: Locale): Json {
  // The CreativeWork lives ON its case-study page — url/@id must be that page,
  // never liveUrl (which is '#' for in-production work). The live site, when
  // real, is exposed separately as sameAs.
  const pageUrl = absoluteUrl(localizedPath(locale, `work/${project.slug}`))
  const live = project.isInternal ? null : visitUrl(project)
  // Inlet is a real SaaS product — dual-typed so engines see the application.
  const isApp = project.slug === 'inlet'
  return {
    '@context': 'https://schema.org',
    '@type': isApp ? ['CreativeWork', 'SoftwareApplication'] : 'CreativeWork',
    ...(isApp ? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' } : {}),
    ...(project.underMicrodidact ? { sourceOrganization: MICRODIDACT_ORG } : {}),
    '@id': `${pageUrl}#work`,
    name: project.name,
    headline: project.tagline[locale],
    description: project.description[locale],
    url: pageUrl,
    inLanguage: inLanguage(locale),
    dateCreated: String(project.year),
    keywords: project.tags.join(', '),
    about: project.category,
    creator: { '@id': ORG_ID },
    ...(project.thumb ? { image: absoluteUrl(project.thumb) } : {}),
    ...(live ? { sameAs: live } : {}),
  }
}
