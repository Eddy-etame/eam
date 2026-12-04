import type { Locale } from '@/i18n/config'

/**
 * THE OFFERS — one list of four, the only one on the site (Eddy's ruling,
 * 2026-12-04: « one list of four offers everywhere »). Every surface that
 * names an offer projects THIS array: the services hub, the four landing
 * pages, the doors of the contact page, the structured data, the markdown
 * twins. Nothing else may declare an offer, its price or what it contains.
 *
 * Every line is OUTCOME-LED (the client’s gain, not our identity) and
 * truth-audited: deliverables are what we actually ship, proofs are real case
 * slugs with captures. The `sujet` key prefills the contact form.
 * (Conversion audit 2026-07-16: these pages are the funnel.)
 *
 * Prices: none for a website (ruling 2026-10-03 — the quote is free and
 * fitted); the monthly SEO & GEO retainer is the one public figure, from
 * 650 € excl. VAT since 2026-12-04 (it was 300 €). Never write a figure here
 * that Eddy has not stated.
 *
 * « Immersif & identité » is no longer an offer of its own: it is the
 * SIGNATURE option of the showcase site (same ruling) — see `option`.
 */

type L = Record<Locale, string>

export interface ServiceOption {
  /** ?sujet= key that prefills the form with the offer AND its option. */
  sujet: string
  /** In-page anchor on the offer's landing page. */
  anchor: string
  name: L
  /** What the option is, in plain words — shown wherever its name is. */
  sub: L
  lead: L
  parts: { title: L; text: L }[]
}

export interface ServicePage {
  slug: string
  sujet: string
  name: L
  /** The public figure, when the offer has one (see the note on prices above). */
  price: L | null
  /** The bare number behind `price`, for structured data. */
  priceEur?: number
  /** Three lines: what the offer contains, said the same way on every card. */
  includes: L[]
  /** An option that lives inside the offer. */
  option?: ServiceOption
  /** Outcome-led H1 — what the CLIENT gets. */
  h1: L
  lead: L
  deliverables: { title: L; text: L }[]
  /** Existing case-study slugs shown as proof (must have thumbs). */
  proofSlugs: string[]
  proofsTitle: L
  faq: { q: L; a: L }[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'site-vitrine',
    sujet: 'site-vitrine',
    name: { fr: 'Site vitrine sur-mesure', en: 'Bespoke showcase website' },
    price: null,
    includes: [
      { fr: 'Design sur-mesure — jamais de template', en: 'Bespoke design — never a template' },
      { fr: 'SEO technique + données structurées', en: 'Technical SEO + structured data' },
      { fr: 'Performance et accessibilité soignées', en: 'Careful performance and accessibility' },
    ],
    option: {
      sujet: 'signature',
      anchor: 'signature',
      name: { fr: 'Signature', en: 'Signature' },
      sub: { fr: 'identité visuelle & expérience immersive', en: 'visual identity & immersive experience' },
      lead: {
        fr: "La vitrine sur-mesure part de votre marque telle qu’elle existe : votre logo, vos couleurs. Avec Signature, nous dessinons aussi la marque — puis nous la mettons en mouvement.",
        en: 'The bespoke showcase site starts from your brand as it stands: your logo, your colours. With Signature we draw the brand as well — then set it in motion.',
      },
      parts: [
        {
          title: { fr: 'Direction artistique complète', en: 'Full art direction' },
          text: {
            fr: 'Un parti pris visuel tenu sur chaque page : typographie, couleur, rythme, image.',
            en: 'One visual stance held on every page: type, colour, rhythm, imagery.',
          },
        },
        {
          title: { fr: 'Identité, du logo au pixel', en: 'Identity, from logo to pixel' },
          text: {
            fr: 'Logo, système visuel et règles d’usage, cohérents du premier écran au dernier.',
            en: 'Logo, visual system and usage rules, consistent from the first screen to the last.',
          },
        },
        {
          title: { fr: 'Motion et 3D temps réel', en: 'Motion and real-time 3D' },
          text: {
            fr: 'Transitions, défilement mis en scène, 3D dans le navigateur — si le projet le mérite, jamais pour décorer.',
            en: 'Transitions, staged scrolling, 3D in the browser — when the project deserves it, never as decoration.',
          },
        },
      ],
    },
    h1: {
      fr: 'Un site qui transforme les visites en clients.',
      en: 'A website that turns visits into customers.',
    },
    lead: {
      fr: "Votre vitrine travaille jour et nuit : trouvée sur Google et citée par les IA, rapide sur mobile, et conçue pour amener le visiteur jusqu’au contact.",
      en: 'Your site works day and night: found on Google and cited by AI engines, fast on mobile, and built to walk visitors to your inbox.',
    },
    deliverables: [
      {
        title: { fr: 'Design sur-mesure', en: 'Bespoke design' },
        text: {
          fr: 'Jamais de template — chaque page est dessinée pour votre marque, à partir de votre logo et de vos couleurs.',
          en: 'Never a template — every page is drawn for your brand, from your logo and your colours.',
        },
      },
      {
        title: { fr: 'Rapide sur tous les téléphones', en: 'Fast on every phone' },
        text: {
          fr: "La majorité de vos clients arrivent sur mobile : le site est pensé d’abord pour eux.",
          en: 'Most of your customers arrive on mobile: the site is designed for them first.',
        },
      },
      {
        title: { fr: 'Trouvé sur Google et par les IA', en: 'Found on Google and by AI' },
        text: {
          fr: 'SEO technique, données structurées et fichier llms.txt — visible dans les recherches ET dans les réponses de ChatGPT ou Google.',
          en: 'Technical SEO, structured data and an llms.txt file — visible in searches AND in ChatGPT or Google answers.',
        },
      },
      {
        title: { fr: 'Conçu pour le contact', en: 'Built for contact' },
        text: {
          fr: "Chaque section guide vers l’appel, le message ou la réservation — pas de décoration sans intention.",
          en: 'Every section guides toward the call, the message or the booking — no decoration without intent.',
        },
      },
    ],
    proofSlugs: ['beldi-fusion', 'jcboyang-conseil', 'temps-dance'],
    proofsTitle: { fr: 'Des vitrines que nous avons livrées', en: 'Showcase sites we shipped' },
    faq: [
      {
        q: { fr: 'Combien coûte un site vitrine ?', en: 'How much does a showcase site cost?' },
        a: {
          fr: 'Chaque site vitrine est chiffré sur-mesure, selon le nombre de pages, les fonctionnalités et les contenus à créer. Décrivez-nous votre projet : vous recevez un devis précis et gratuit sous 24 à 48 heures, sans engagement.',
          en: 'Every showcase site is priced to measure — number of pages, features, content to create. Tell us about your project: you get a precise, free quote within 24–48 hours, with no commitment.',
        },
      },
      {
        q: { fr: 'Qu’est-ce que l’option Signature ?', en: 'What is the Signature option?' },
        a: {
          fr: 'Signature est l’option du site vitrine sur-mesure qui ajoute l’identité visuelle et l’expérience immersive : direction artistique complète, identité déclinée du logo au pixel, motion et 3D temps réel si le projet le mérite. Elle se chiffre dans le même devis que le site.',
          en: 'Signature is the option of the bespoke showcase site that adds visual identity and an immersive experience: full art direction, identity carried from logo to pixel, motion and real-time 3D when the project deserves it. It is priced in the same quote as the site.',
        },
      },
      {
        q: { fr: 'Combien de temps pour livrer ?', en: 'How long does delivery take?' },
        a: {
          fr: "Le délai dépend du périmètre — il est fixé dans le devis et tenu. Vous parlez directement aux trois ingénieurs qui construisent votre site.",
          en: 'Timelines depend on scope — set in the quote and kept. You speak directly to the three engineers building your site.',
        },
      },
      {
        q: { fr: 'Le site sera-t-il à moi ?', en: 'Will I own the site?' },
        a: {
          fr: 'Oui. Le design et le code vous appartiennent — pas d’abonnement captif, pas de plateforme propriétaire.',
          en: 'Yes. The design and the code are yours — no captive subscription, no proprietary platform.',
        },
      },
    ],
  },
  {
    slug: 'e-commerce',
    sujet: 'e-commerce',
    name: { fr: 'E-commerce', en: 'E-commerce' },
    price: null,
    includes: [
      { fr: 'Tunnel de commande sans friction', en: 'Frictionless checkout funnel' },
      { fr: 'Paiement Stripe ou solution existante', en: 'Stripe or your existing payment stack' },
      { fr: 'Synchronisation catalogue possible', en: 'Catalogue sync where needed' },
    ],
    h1: {
      fr: 'Une boutique qui vend pendant que vous travaillez.',
      en: 'A store that sells while you work.',
    },
    lead: {
      fr: "Tunnel de commande sans friction, paiement fiable, catalogue synchronisé — comme Box Plus, la boutique officielle du réseau Boxing Center.",
      en: 'Frictionless checkout, reliable payments, a synced catalogue — like Box Plus, the official store we shipped for the Boxing Center network.',
    },
    deliverables: [
      {
        title: { fr: 'Tunnel de commande sans friction', en: 'Frictionless checkout' },
        text: {
          fr: 'Chaque étape supprimée est une vente gagnée — panier, paiement et confirmation pensés mobile d’abord.',
          en: 'Every removed step is a sale won — cart, payment and confirmation designed mobile-first.',
        },
      },
      {
        title: { fr: 'Paiement Stripe ou existant', en: 'Stripe or your existing stack' },
        text: {
          fr: 'Stripe, PrestaShop, solution en place : nous branchons la boutique sur votre réalité, pas l’inverse.',
          en: 'Stripe, PrestaShop or what you already run: we plug the store into your reality, not the reverse.',
        },
      },
      {
        title: { fr: 'Catalogue synchronisé', en: 'Synced catalogue' },
        text: {
          fr: 'Vos produits et plannings peuvent se mettre à jour tout seuls depuis vos outils métier.',
          en: 'Your products and schedules can update themselves from your business tools.',
        },
      },
      {
        title: { fr: 'Livraison intégrée', en: 'Delivery integrated' },
        text: {
          fr: 'Uber Eats, Deliveroo ou votre propre logistique — reliés proprement à la commande.',
          en: 'Uber Eats, Deliveroo or your own logistics — cleanly wired into the order flow.',
        },
      },
    ],
    proofSlugs: ['box-plus', 'mon-boum', 'la-brigade-mobile'],
    proofsTitle: { fr: 'Du commerce que nous avons livré', en: 'Commerce we shipped' },
    faq: [
      {
        q: { fr: 'Combien coûte une boutique en ligne ?', en: 'How much does an online store cost?' },
        a: {
          fr: 'Chaque boutique est chiffrée selon son catalogue et ses intégrations — paiement, stock, livraison. Décrivez-nous la vôtre : vous recevez un devis précis et gratuit sous 24 à 48 heures, sans engagement.',
          en: 'Every store is priced on its catalogue and integrations — payment, stock, delivery. Tell us about yours: you get a precise, free quote within 24–48 hours, with no commitment.',
        },
      },
      {
        q: {
          fr: 'Puis-je garder mon système de caisse ou de gestion ?',
          en: 'Can I keep my POS or management system?',
        },
        a: {
          fr: "Dans la plupart des cas, oui : nous avons déjà relié une boutique à PrestaShop et à un logiciel de gestion de salles (Deciplus) sans rien casser.",
          en: 'In most cases, yes: we have already bridged a store to PrestaShop and to a gym-management system (Deciplus) without breaking anything.',
        },
      },
      {
        q: { fr: 'Qui gère la boutique ensuite ?', en: 'Who runs the store afterwards?' },
        a: {
          fr: 'Vous — elle est construite pour être administrée sans nous. Et nous restons joignables en direct si besoin.',
          en: 'You do — it is built to be run without us. And we stay directly reachable when needed.',
        },
      },
    ],
  },
  {
    slug: 'seo-geo',
    sujet: 'seo-geo',
    name: { fr: 'SEO & GEO', en: 'SEO & GEO' },
    price: { fr: '650 € / mois', en: '€650 / mo' },
    priceEur: 650,
    includes: [
      { fr: 'Optimisation continue — Google et moteurs IA', en: 'Continuous optimisation — Google and AI engines' },
      { fr: 'Données structurées et llms.txt entretenus', en: 'Structured data and llms.txt maintained' },
      { fr: 'Rapport mensuel', en: 'Monthly report' },
    ],
    h1: {
      fr: 'Être trouvé sur Google — et cité par les IA.',
      en: 'Be found on Google — and cited by AI.',
    },
    lead: {
      fr: "Vos futurs clients cherchent sur Google et demandent à ChatGPT. Nous travaillons les deux : SEO technique ET visibilité IA, avec un rapport mensuel.",
      en: 'Your future customers search Google and ask ChatGPT. We work both: technical SEO AND visibility inside answer engines — with a monthly report.',
    },
    deliverables: [
      {
        title: { fr: 'SEO technique complet', en: 'Full technical SEO' },
        text: {
          fr: 'Vitesse, données structurées Schema.org, maillage, balises — le socle que Google mesure.',
          en: 'Speed, Schema.org structured data, internal linking, tags — the foundation Google measures.',
        },
      },
      {
        title: { fr: 'GEO — visibilité IA', en: 'GEO — AI visibility' },
        text: {
          fr: 'Contenu lisible par les moteurs de réponse, fichier llms.txt, réponses factuelles directes — la méthode appliquée à ce site même.',
          en: 'Answer-engine-readable content, an llms.txt file, direct factual answers — the method applied to this very site.',
        },
      },
      {
        title: { fr: 'SEO local', en: 'Local SEO' },
        text: {
          fr: "Être trouvé par les clients de votre ville et de votre quartier — la recherche qui remplit les carnets de commande.",
          en: 'Be found by customers in your city and neighbourhood — the searches that fill order books.',
        },
      },
      {
        title: { fr: 'Rapport mensuel — et preuves publiques', en: 'Monthly report — and public proof' },
        text: {
          fr: 'Ce qui a bougé, ce qui vient — et nos mesures de citation IA publiées sur la page Preuves, absences comprises.',
          en: 'What moved, what is next — and our AI-citation measurements published on the Proof page, misses included.',
        },
      },
    ],
    proofSlugs: ['kermhosting', 'beldi-fusion', 'marche-de-mo'],
    proofsTitle: { fr: 'Des sites construits SEO-first', en: 'Sites built SEO-first' },
    faq: [
      {
        q: { fr: "Qu’est-ce que le GEO exactement ?", en: 'What exactly is GEO?' },
        a: {
          fr: "Le GEO (Generative Engine Optimization) consiste à rendre votre site compréhensible et citable par les moteurs de réponse IA — ChatGPT, Perplexity, les AI Overviews de Google — en plus du référencement classique.",
          en: "GEO (Generative Engine Optimization) makes your site understandable and citable by AI answer engines — ChatGPT, Perplexity, Google’s AI Overviews — on top of classic SEO.",
        },
      },
      {
        q: { fr: 'Combien ça coûte ?', en: 'How much does it cost?' },
        a: {
          fr: "L’accompagnement mensuel démarre à 650 € HT par mois. L’audit initial de votre site est gratuit.",
          en: 'Monthly support starts at €650 excl. VAT per month. The initial audit of your site is free.',
        },
      },
      {
        q: { fr: 'En combien de temps voit-on des résultats ?', en: 'How fast are results visible?' },
        a: {
          fr: 'Le référencement est un travail de fond : les premiers mouvements se mesurent en semaines, les positions solides en mois. Le rapport mensuel montre chaque progression — nous ne promettons jamais de position.',
          en: 'Search is a long game: first movements show in weeks, solid rankings in months. The monthly report shows every step — we never promise a position.',
        },
      },
    ],
  },
  {
    slug: 'refonte',
    sujet: 'refonte',
    name: { fr: 'Refonte & performance', en: 'Rebuild & performance' },
    price: null,
    includes: [
      { fr: 'Audit complet offert avant la première ligne', en: 'Full audit, free, before the first line' },
      { fr: 'Contenus, positions Google et liens préservés', en: 'Content, Google rankings and links preserved' },
      { fr: 'Vitesse, accessibilité, sécurité : mesurées', en: 'Speed, accessibility, security: measured' },
    ],
    h1: {
      fr: 'Votre site existant, forgé à neuf.',
      en: 'Your existing site, forged anew.',
    },
    lead: {
      fr: "Un site lent ou daté coûte des clients chaque semaine. Nous reconstruisons l’existant : plus rapide, plus propre, mieux classé — sans perdre ce qui fonctionne.",
      en: 'A slow or dated site costs you customers every week. We rebuild what exists: faster, cleaner, better ranked — without losing what works.',
    },
    deliverables: [
      {
        title: { fr: 'Audit complet offert', en: 'Full audit included' },
        text: {
          fr: 'Performance, SEO, visibilité IA, sécurité : nous radiographions votre site avant de toucher une ligne.',
          en: 'Performance, SEO, AI visibility, security: we X-ray your site before touching a line.',
        },
      },
      {
        title: { fr: 'Migration sans casse', en: 'Migration without breakage' },
        text: {
          fr: 'Vos contenus, vos positions Google et vos liens sont préservés — redirections soignées comprises.',
          en: 'Your content, Google rankings and links are preserved — careful redirects included.',
        },
      },
      {
        title: { fr: 'Performance mesurable', en: 'Measurable performance' },
        text: {
          fr: 'Un site reconstruit chez nous se mesure : vitesse, accessibilité, sécurité des en-têtes.',
          en: 'A site we rebuild is measurable: speed, accessibility, header security.',
        },
      },
      {
        title: { fr: 'Design remis au niveau', en: 'Design brought up to standard' },
        text: {
          fr: "L’image de votre entreprise cesse d’être en retard sur la qualité de votre travail.",
          en: 'Your company’s image stops lagging behind the quality of your work.',
        },
      },
    ],
    proofSlugs: ['la-brigade-mobile', 'boxing-center-portet', 'box-plus'],
    proofsTitle: { fr: 'Des refontes que nous avons menées', en: 'Rebuilds we carried out' },
    faq: [
      {
        q: { fr: 'Combien coûte une refonte ?', en: 'How much does a rebuild cost?' },
        a: {
          fr: "Le prix d’une refonte dépend de l’existant : taille du site, contenus à reprendre, fonctionnalités. L’audit initial est gratuit et vous appartient, même si nous ne travaillons pas ensemble — le devis suit sous 24 à 48 heures.",
          en: 'A rebuild is priced on what exists: site size, content to carry over, features. The initial audit is free and yours to keep, even if we never work together — the quote follows within 24–48 hours.',
        },
      },
      {
        q: { fr: 'Vais-je perdre mon référencement ?', en: 'Will I lose my rankings?' },
        a: {
          fr: 'Non — la préservation du SEO est un critère de la refonte : inventaire des pages, redirections, données structurées reconstruites.',
          en: 'No — SEO preservation is a rebuild requirement: page inventory, redirects, structured data rebuilt.',
        },
      },
      {
        q: { fr: 'Mon site restera-t-il en ligne pendant la refonte ?', en: 'Will my site stay online during the rebuild?' },
        a: {
          fr: 'Oui. La refonte se construit à côté ; la bascule se fait quand tout est prêt, en quelques minutes.',
          en: 'Yes. The rebuild happens alongside; the switch takes minutes, once everything is ready.',
        },
      },
    ],
  },
]

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug)
