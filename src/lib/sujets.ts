/**
 * ?sujet= → human label, split out of services-pages.ts so CLIENT components
 * (ContactForm) can resolve the prefill without dragging all 15 KB of
 * landing-page copy into their chunk — same doctrine as taxonomy.ts.
 * KEEP IN SYNC with servicePages[].sujet/name (and its option's), plus the
 * extras used by the Radiographie and application entry points.
 * `identite` is the key the former « immersif & identité » offer used: links
 * already in the wild keep prefilling, with the option's name.
 */
export const sujetLabels: Record<string, { fr: string; en: string }> = {
  'site-vitrine': { fr: 'Site vitrine sur-mesure', en: 'Bespoke showcase website' },
  'e-commerce': { fr: 'E-commerce', en: 'E-commerce' },
  'seo-geo': { fr: 'SEO & GEO', en: 'SEO & GEO' },
  refonte: { fr: 'Refonte & performance', en: 'Rebuild & performance' },
  application: { fr: 'Application métier / SaaS', en: 'Business application / SaaS' },
  signature: {
    fr: 'Site vitrine sur-mesure — option Signature (identité visuelle & expérience immersive)',
    en: 'Bespoke showcase website — Signature option (visual identity & immersive experience)',
  },
  identite: {
    fr: 'Site vitrine sur-mesure — option Signature (identité visuelle & expérience immersive)',
    en: 'Bespoke showcase website — Signature option (visual identity & immersive experience)',
  },
  radiographie: {
    fr: 'Radiographie gratuite\nAdresse de mon site : ',
    en: 'Free website X-ray\nMy site address: ',
  },
}
