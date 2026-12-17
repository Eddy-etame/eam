import { categoryLabels, categories } from '@/lib/taxonomy'
import type { Localized, ProjectCategory } from '@/lib/taxonomy'

/**
 * EAM — Project portfolio data. Source of truth for every Work surface.
 *
 * ⚠️ DRAFT METRICS: outcome figures (percentages, Lighthouse scores, user
 * counts) are carried over from the brief and are NOT yet client-verified.
 * Treat them as provisional copy until EAM signs off — see CaseStudy display.
 *
 * Internal/NDA projects (isInternal: true) MUST never expose a live URL or a
 * real screenshot. They render via InternalCard with a confidential badge.
 *
 * Taxonomy (categories + labels) lives in lib/taxonomy.ts — CLIENT components
 * import it from there so this registry never enters a client JS chunk.
 * Server code may use the re-exports below.
 */

export { categoryLabels, categories }
export type { Localized, ProjectCategory }

export interface Project {
  slug: string
  name: string
  client: string
  tagline: Localized
  description: Localized
  category: ProjectCategory
  tags: string[]
  /** '#' for internal/NDA projects (never a live link). */
  liveUrl: string
  /** Eddy's call, dated with its reason: the card and the case stay, but no
   *  button leads out — frames keep the bare domain as a label only. Read
   *  through `visitUrl()`; never test liveUrl alone where a link is drawn. */
  visitHidden?: string
  /** Real site screenshot under /public/thumbs/<slug>.jpg (set only when captured). */
  thumb?: string
  /** Its phone twin under /public/thumbs/<slug>-m.jpg — a real 430×932 viewport
   *  at 2x, shot in the same pass. Case covers lead with it on phone screens. */
  thumbM?: string
  /** Built under the Microdidact collective (Eddy 2026-07-14) — badges + the
   *  Microdidact world on /work. Solo works: kermhosting, jcboyang-conseil. */
  underMicrodidact?: boolean
  /** Member of a world on /work — it is shown inside that world, never as a
   *  solo card on the registre. */
  world?: 'boxing-center'
  /** An event site — a gala, a cup, an opening. It stands in the Événements
   *  band on /work (never in the solo band) and carries its date and venue
   *  wherever the card or the case is shown. A date never goes stale; a
   *  status (« à venir ») would, so there is none. */
  event?: { when: Localized; where: string }
  /** A family entry standing for several separately deployed sites — each one
   *  counts in the live-site total and is listed on the case page. */
  sites?: { name: string; url: string; thumb: string; thumbM?: string }[]
  /** Brand colour used as the card accent. */
  color: string
  year: number
  isFeatured: boolean
  isInternal: boolean
  techStack: string[]
  caseStudy: {
    problem: Localized
    solution: Localized
    outcome: Localized
    /** Client-verified results only — when true, the provisional note is dropped. */
    outcomeVerified?: boolean
    /** Stat band. Craft-level or self-reported figures only — never invented client data. */
    metrics?: { value: string; label: Localized }[]
    /** Screenshot sequence under /public (rendered as a scroll gallery when present). */
    gallery?: string[]
    testimonial?: { quote: Localized; author: string; role?: Localized }
  }
}

export const projects: Project[] = [
  // ── SPORT & BIEN-ÊTRE ─────────────────────────────────────────────────────
  // Boxing Center ecosystem is LIVE on its own bought domains (every URL
  // probed 200 on 2026-10-23): five salle sites (boxing-center-portet.fr,
  // clubmma.fr, boxe-toulouse.com, club-boxe-toulouse.com, mmatoulouse.com),
  // two boxe-anglaise clubs (toulouse-minimes-boxing-club.fr,
  // club-boxe-blagnac.fr), eight proximity sites (boxingcenter-<ville>.fr —
  // Blagnac joined 2026-10-13), the official store (boutique.boxingcenter.fr)
  // + five network tools: the coach-planning app (vercel.app), the «séance
  // d'essai offerte» funnel (seance-offerte.boxingcenter.fr), the «continuer
  // l'aventure» member-transfer form (aventure.boxingcenter.fr) and the kids'
  // camp site, now on its bought domain too (stage.boxingcenter.fr) and the
  // educational-boxing site for children (boxe-enfant.fr, joined 2026-10-23)
  // — 21 live pieces. boxingcenter.fr remains the legacy WordPress site. The umbrella
  // keeps liveUrl '#' — it IS the world door, each piece carries its own
  // link. No client metrics invented.
  // NOT in this world (Eddy 2026-10-03): Boutique de Boxe "is not a Boxing
  // Center website" — it and Matos de Boxe are stores with their own brand
  // and stand as solo projects; Noble Art Portésien is a distinct association
  // sharing the Portet venue, solo too. NOT listed at all:
  // concours.boxingcenter.fr, materiel-de-boxe.fr, Créneau Coach.
  {
    slug: 'boxing-center',
    name: 'Boxing Center',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'Cinq salles, vingt et une pièces en ligne. Une seule obsession.',
      en: 'Five gyms, twenty-one live pieces. One obsession.',
    },
    description: {
      fr: "L'écosystème digital du réseau Boxing Center — cinq sites de salle immersifs (Portet, États-Unis, Minimes, St-Cyprien, Ramonville), deux clubs de boxe anglaise (TMBC, Blagnac), huit sites de proximité autour de Toulouse, la boutique officielle Box Plus et les outils du réseau — planning des coachs, tunnel « séance d'essai offerte », transfert des adhérents, stages enfants, cours enfants. Chaque site sur son propre domaine, aucun dupliqué.",
      en: 'The digital ecosystem of the Boxing Center network — five immersive gym sites (Portet, États-Unis, Minimes, St-Cyprien, Ramonville), two English-boxing clubs (TMBC, Blagnac), eight proximity sites around Toulouse, the official Box Plus store and the network tools — coach planning, free-trial funnel, member transfer, kids’ camps, kids’ classes. Every site on its own domain, none duplicated.',
    },
    category: 'Sport & Bien-être',
    tags: ['Sport de combat', 'Boxe', 'WebGL / 3D', 'Three.js', 'Réseau', 'Toulouse'],
    liveUrl: '#',
    world: 'boxing-center',
    color: '#1E2044',
    year: 2026,
    isFeatured: false, // the umbrella lives as the world door on /work, not a rail card
    isInternal: false,
    techStack: ['Next.js', 'TypeScript', 'Three.js / WebGL', 'GSAP', 'Lenis', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Un réseau de salles réputé sur un site vieillissant et uniforme — aucune salle ne se distingue, aucune immersion à la hauteur de l'énergie du club.",
        en: 'A respected gym network on an ageing, uniform site — no gym stands out, no immersion worthy of the club’s energy.',
      },
      solution: {
        fr: "Une maquette immersive par salle : monolithe d'acier en 3D temps réel, survol scroll-piloté des zones, double palette commutable, typographie et métal propres à chaque lieu — copie toujours dans le DOM (SEO/a11y), la 3D en enrichissement progressif avec repli sans-WebGL.",
        en: 'One immersive maquette per gym: a real-time 3D steel monolith, a scroll-driven flythrough of the zones, a switchable dual palette, and per-venue type and metal — all copy stays in the DOM (SEO/a11y), 3D as progressive enhancement with a no-WebGL fallback.',
      },
      outcome: {
        fr: "En ligne (2026) — vingt et une pièces déployées : cinq sites de salle, deux clubs de boxe anglaise, huit sites de proximité, la boutique officielle et cinq outils, chaque site sur son propre nom de domaine. Indicateurs clients publiés après mesure, jamais avant.",
        en: 'Live (2026) — twenty-one pieces deployed: five gym sites, two English-boxing clubs, eight proximity sites, the official store and five tools, every site on its own domain name. Client metrics published after measurement, never before.',
      },
      // Craft facts — not client outcomes.
      metrics: [
        { value: '5', label: { fr: 'salles, une identité chacune', en: 'gyms, one identity each' } },
        { value: '21', label: { fr: 'pièces en ligne — sites, boutique, outils', en: 'live pieces — sites, store, tools' } },
        { value: '3D', label: { fr: 'monolithe temps réel (Three.js)', en: 'real-time monolith (Three.js)' } },
      ],
      // Captures of what EAM built — salles, clubs, proximity, the store.
      gallery: [
        '/thumbs/boxing-center-portet.jpg',
        '/thumbs/boxing-center-etats-unis.jpg',
        '/thumbs/boxing-center-minimes.jpg',
        '/thumbs/boxing-center-st-cyprien.jpg',
        '/thumbs/boxing-center-ramonville.jpg',
        '/thumbs/tmbc.jpg',
        '/thumbs/club-boxe-blagnac.jpg',
        '/thumbs/bc-sat-colomiers.jpg',
        '/thumbs/box-plus.jpg',
      ],
    },
  },
  {
    slug: 'boxing-center-portet',
    name: 'Boxing Center — Portet',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: "L'arène, forgée pour le web",
      en: 'The arena, forged for the web',
    },
    description: {
      fr: "Vitrine immersive pour la salle phare du réseau — 600 m² dédiés aux sports de combat à Portet-sur-Garonne, avec ring de boxe anglaise et cage MMA. Le nom du club se forme en particules à l'ouverture, puis scroll cinématique, scènes 3D et son d'ambiance.",
      en: 'An immersive showcase for the flagship of the network — 600 m² dedicated to combat sports in Portet-sur-Garonne, with an English-boxing ring and an MMA cage. The club name assembles from particles on arrival, then cinematic scroll, 3D scenes and ambient sound.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe', 'Sport de combat', 'WebGL / 3D', 'Immersif', 'Toulouse'],
    liveUrl: 'https://boxing-center-portet.fr/',
    world: 'boxing-center',
    color: '#E8001C',
    year: 2026,
    isFeatured: true,
    isInternal: false,
    techStack: ['Next.js', 'TypeScript', 'Three.js / WebGL', 'GSAP', 'Lenis', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Une salle phare — 600 m², un ring de boxe anglaise, une cage MMA, neuf disciplines — enfermée dans un site générique qui ne transmettait ni la puissance du lieu ni la richesse de son planning.",
        en: 'A flagship room — 600 m², an English-boxing ring, an MMA cage, nine disciplines — trapped in a generic site that conveyed neither the power of the place nor the depth of its schedule.',
      },
      solution: {
        fr: "Une vitrine « arène polie » : noir mat, argent et rouge de combat, défilement lissé par Lenis, chorégraphie GSAP et décor d'arène en Three.js en surcouche discrète, avec repli sans-WebGL. Toute la copie reste dans le DOM ; la 3D n'est qu'atmosphère. Légibilité WCAG AA verrouillée.",
        en: 'A “polished-arena” showcase: matte black, silver and fight-red, Lenis-smoothed scroll, GSAP choreography and a quiet Three.js arena overlay, with a no-WebGL fallback. Every line of copy stays in the DOM; the 3D is atmosphere only. WCAG-AA legibility locked.',
      },
      outcome: {
        fr: "En ligne (2026) sur boxing-center-portet.fr — l'expérience « arène polie » complète, 31 pages dont une par discipline et par coach, planning vivant, FAQ et conseils, avec repli sans-WebGL et copie DOM pour la performance, le SEO local et l'accessibilité.",
        en: 'Live (2026) at boxing-center-portet.fr — the full “polished-arena” experience, 31 pages including one per discipline and per coach, a live schedule, FAQs and guides, with a no-WebGL fallback and DOM copy for performance, local SEO and accessibility.',
      },
    },
  },
  {
    slug: 'boxing-center-etats-unis',
    name: 'Boxing Center — États-Unis',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'Un monument que l’on approche',
      en: 'A monument you approach',
    },
    description: {
      fr: "Salle États-Unis — présentée par le club comme la plus grande salle de sports de combat de France. DA « monument » : marine et bronze, capitales gravées à la Cinzel, et un véritable monolithe d'acier en Three.js que l'on traverse.",
      en: 'The États-Unis room — billed by the club as the largest combat-sports gym in France. A “monument” art direction: navy and bronze, Cinzel engraved caps, and a real Three.js steel monolith you walk through.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe', 'Sport de combat', 'WebGL / 3D', 'Three.js', 'Toulouse'],
    liveUrl: 'https://clubmma.fr/',
    world: 'boxing-center',
    color: '#7A3D16',
    year: 2026,
    isFeatured: true,
    isInternal: false,
    techStack: ['Next.js', 'TypeScript', 'Three.js / WebGL', 'GSAP', 'Lenis', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "La salle amirale méritait mieux qu'une fiche : il fallait faire ressentir l'échelle du bâtiment et distinguer ce lieu sans dupliquer ni contenu ni look.",
        en: 'The flagship room deserved more than a listing: the sheer scale of the building had to be felt, and the venue set apart without duplicating content or look.',
      },
      solution: {
        fr: "Un hero monolithe acier/bronze révélé au curseur, puis un survol scroll-piloté de trois salles-zones (I/II/III), fondu par la distance caméra. Bascule de palette bronze/acier persistée (sans flash). Repli vidéo + scroll photo quand le WebGL manque.",
        en: 'A steel/bronze monolith hero revealed by the cursor, then a scroll-driven flythrough of three zone-rooms (I/II/III), cross-dissolved by camera distance. A persisted bronze/steel palette toggle (no flash). Video + photo-scroll fallback when WebGL is unavailable.',
      },
      outcome: {
        fr: "En ligne (2026) sur clubmma.fr — le walkthrough Three.js réel avec repli DOM, au service de la plus grande salle de sports de combat de France.",
        en: 'Live (2026) at clubmma.fr — the real Three.js walkthrough with a DOM fallback, serving the largest combat-sports gym in France.',
      },
    },
  },
  {
    slug: 'boxing-center-minimes',
    name: 'Boxing Center — Minimes',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'Le club où Toulouse apprend à boxer',
      en: 'Where Toulouse learns to box',
    },
    description: {
      fr: "Le site du club des Minimes, à la Barrière de Paris — boxe anglaise, boxe éducative, Boxing Lady, pieds-poings et cross training. Un hero vidéo découpé dans le lettrage du club, avec bascule pochoir / plein, et une visite rythmée en rounds.",
      en: 'The site of the Minimes club, at Barrière de Paris — English boxing, youth boxing, Boxing Lady, kick-boxing and cross training. A video hero cut through the club lettering, with a stencil / solid toggle, and a visit paced in rounds.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe', 'Sport de combat', 'Vidéo', 'SEO Local', 'Toulouse'],
    liveUrl: 'https://boxe-toulouse.com/',
    world: 'boxing-center',
    color: '#C8102E',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro', 'Canvas', 'Cloudinary', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Le club historique du réseau devait répondre en une page à la question de tout débutant — « est-ce pour moi ? » — et se classer sur la requête la plus disputée de la ville : club de boxe à Toulouse.",
        en: 'The network’s historic club had to answer every beginner’s question in one page — “is this for me?” — and rank on the most contested query in town: boxing club in Toulouse.',
      },
      solution: {
        fr: "Un hero où la vidéo de la salle passe à travers le lettrage BOXING MINIMES, commutable en un clic entre pochoir et plein. La visite avance par rounds numérotés — salle, activités, coachs, planning, tarifs — et chaque page porte ses données structurées, ses avis et son plan d'accès.",
        en: 'A hero where the gym video plays through the BOXING MINIMES lettering, switchable in one click between stencil and solid. The visit moves in numbered rounds — gym, classes, coaches, schedule, pricing — and every page carries its structured data, reviews and access map.',
      },
      outcome: {
        fr: "En ligne (2026) sur boxe-toulouse.com — son propre nom de domaine, taillé pour la requête. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at boxe-toulouse.com — its own domain name, cut for the query. Rankings published after measurement, never before.',
      },
    },
  },
  {
    slug: 'boxing-center-st-cyprien',
    name: 'Boxing Center — Saint-Cyprien',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'Rive gauche, à quatre minutes du métro',
      en: 'Left bank, four minutes from the metro',
    },
    description: {
      fr: "Le site du club de Saint-Cyprien, rive gauche de Toulouse — boxe anglaise, thaï / K1, grappling, Hyrox, Lady Punch et école de boxe dès 3 ans, à 4 minutes du métro A. Le blason du réseau posé sur la salle elle-même, et l'essentiel dès le premier écran.",
      en: 'The site of the Saint-Cyprien club, on Toulouse’s left bank — English boxing, Thai / K1, grappling, Hyrox, Lady Punch and a boxing school from age 3, four minutes from metro line A. The network crest set over the room itself, and the essentials on the very first screen.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe', 'Sport de combat', 'SEO Local', 'Toulouse'],
    liveUrl: 'https://club-boxe-toulouse.com/',
    world: 'boxing-center',
    color: '#1F3A6B',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro', 'SEO Local', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Un club de centre-ville, proche du métro, noyé parmi les salles de sport toulousaines : il fallait dire en un écran où il est, pour qui il est, et ce qu'on y pratique.",
        en: 'A city-centre club, close to the metro, lost among Toulouse’s gyms: one screen had to say where it is, who it is for, and what you train there.',
      },
      solution: {
        fr: "Un hero qui pose le blason sur la salle elle-même, trois faits sous le titre — l'adresse, les six jours d'ouverture, l'accueil des débutants — puis activités, coachs, planning et tarifs. L'offre du moment reste à un clic depuis chaque écran.",
        en: 'A hero that sets the crest over the room itself, three facts under the title — the address, six days a week, beginners welcome — then classes, coaches, schedule and pricing. The current offer stays one click away from every screen.',
      },
      outcome: {
        fr: "En ligne (2026) sur club-boxe-toulouse.com — son propre nom de domaine. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at club-boxe-toulouse.com — its own domain name. Rankings published after measurement, never before.',
      },
    },
  },
  {
    slug: 'boxing-center-ramonville',
    name: 'Boxing Center — Ramonville',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: "L'octogone qui donne l'heure",
      en: 'The octagon that tells the time',
    },
    description: {
      fr: "Le site du club de Ramonville-Saint-Agne — 300 m² d'entraînement dehors et à l'abri, un octogone de 7 mètres, un grand ring, au terminus du métro B. L'octogone du hero tourne : ses huit côtés sont les huit disciplines, et la page affiche l'heure de Paris et la température du plateau.",
      en: 'The site of the Ramonville-Saint-Agne club — 300 m² of covered outdoor training, a 7-metre octagon, a full ring, at the end of metro line B. The hero octagon turns: its eight sides are the eight disciplines, and the page shows Paris time and the temperature on the training floor.',
    },
    category: 'Sport & Bien-être',
    tags: ['MMA', 'Boxe', 'Sport de combat', 'Assistant IA', 'SEO Local', 'Toulouse'],
    liveUrl: 'https://mmatoulouse.com/',
    world: 'boxing-center',
    color: '#4A6A8F',
    year: 2026,
    isFeatured: true,
    isInternal: false,
    techStack: ['Astro', 'GSAP', 'SVG', 'Assistant IA', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Une salle à ciel ouvert, unique à Toulouse, que rien ne distinguait en ligne : son octogone, son plein air et son métro au bout de la rue n'apparaissaient nulle part.",
        en: 'An open-air gym, unique in Toulouse, with nothing online to set it apart: its octagon, its outdoor floor and the metro at the end of the street appeared nowhere.',
      },
      solution: {
        fr: "L'octogone devient la navigation : il tourne, chaque côté ouvre une discipline. Le planning est vivant — il sait quel cours est en cours et lequel suit —, chaque discipline et chaque coach a sa page, et un assistant répond aux questions du visiteur à partir du planning et des tarifs réels.",
        en: 'The octagon becomes the navigation: it turns, each side opens a discipline. The schedule is live — it knows which class is on and which is next — every discipline and coach has a page, and an assistant answers visitors’ questions from the real schedule and prices.',
      },
      outcome: {
        fr: "En ligne (2026) sur mmatoulouse.com — 28 pages, FAQ et données structurées à l'appui. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at mmatoulouse.com — 28 pages, backed by FAQs and structured data. Rankings published after measurement, never before.',
      },
    },
  },
  {
    // The FFBoxe-affiliated English-boxing club hosted at the Minimes gym —
    // its own brand, its own domain (verified on its live pages 2026-10-03).
    slug: 'tmbc',
    name: 'TMBC',
    client: 'Toulouse Minimes Boxing Club',
    tagline: {
      fr: 'Toulouse Minimes Boxing Club — boxe anglaise, depuis 2017',
      en: 'Toulouse Minimes Boxing Club — English boxing, since 2017',
    },
    description: {
      fr: "Le site du Toulouse Minimes Boxing Club, club de boxe anglaise affilié FFBoxe aux Minimes — débutants, loisirs, compétiteurs et école de boxe dès 3 ans. Une identité d'affiche de gala : lettrage usé, rouge de combat, ring dans la pénombre.",
      en: 'The site of the Toulouse Minimes Boxing Club, an FFBoxe-affiliated English-boxing club in the Minimes district — beginners, leisure, competitors and a boxing school from age 3. A fight-poster identity: distressed lettering, fight-red, a ring in half-light.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe anglaise', 'Club', 'FFBoxe', 'SEO Local', 'Toulouse'],
    liveUrl: 'https://toulouse-minimes-boxing-club.fr/',
    world: 'boxing-center',
    color: '#B0121A',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML / CSS / JavaScript', 'SEO Local', 'Schema.org', 'Vercel'],
    caseStudy: {
      problem: {
        fr: "Un club de boxe anglaise avec sa propre histoire et ses compétiteurs, sans adresse en ligne à son nom : ses tarifs, ses horaires et son école de boxe étaient introuvables.",
        en: 'An English-boxing club with its own history and its competitors, but no online address under its name: its prices, hours and boxing school were nowhere to be found.',
      },
      solution: {
        fr: "Un site à son image — le blason TMBC plein écran, traité comme une affiche de gala —, puis l'essentiel sans détour : l'essai à 10 €, le tarif saison, le métro à 3 minutes, le planning, la galerie et le contact.",
        en: 'A site in its image — the TMBC crest full-screen, treated like a fight poster — then the essentials, straight: the €10 trial, the season price, the metro three minutes away, the schedule, the gallery and the contact.',
      },
      outcome: {
        fr: "En ligne (2026) sur toulouse-minimes-boxing-club.fr — 14 pages sur son propre nom de domaine. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at toulouse-minimes-boxing-club.fr — 14 pages on its own domain name. Rankings published after measurement, never before.',
      },
    },
  },
  {
    slug: 'club-boxe-blagnac',
    name: 'Club de Boxe Blagnac',
    client: 'Club de Boxe Blagnac — réseau Boxing Center',
    tagline: {
      fr: "Six cours, de l'éveil dès 3 ans au groupe compétition",
      en: 'Six classes, from age 3 to the competition squad',
    },
    description: {
      fr: "Le site du club de boxe anglaise de Blagnac, membre du réseau Boxing Center — six cours, six jours sur sept, de l'éveil dès 3 ans au groupe compétition. Une direction éditoriale : grand titre typographique, photographie réelle, aucune information inventée.",
      en: 'The site of the Blagnac English-boxing club, a member of the Boxing Center network — six classes, six days a week, from age 3 to the competition squad. An editorial direction: large typographic title, real photography, no invented information.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe anglaise', 'Club', 'SEO Local', 'GEO', 'Blagnac'],
    liveUrl: 'https://www.club-boxe-blagnac.fr/',
    world: 'boxing-center',
    color: '#C5F04A',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro', 'TypeScript', 'MCP', 'llms.txt', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Un club à faire exister en ligne à Blagnac, face à des clubs installés qui tiennent la première page — avec une règle : ne publier que des faits confirmés.",
        en: 'A club to bring online in Blagnac, against established clubs holding page one — with one rule: publish confirmed facts only.',
      },
      solution: {
        fr: "Un site statique, pensé mobile d'abord : 23 pages, et un build qui audite chacune — titre, description, H1, données structurées, images, indexabilité. Les moteurs de réponse y lisent un llms.txt et un point d'accès MCP en lecture seule.",
        en: 'A static, mobile-first site: 23 pages, and a build that audits each one — title, description, H1, structured data, images, indexability. Answer engines read an llms.txt and a read-only MCP endpoint.',
      },
      outcome: {
        fr: "En ligne (2026) sur club-boxe-blagnac.fr — 23 pages indexables sur son propre nom de domaine. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at club-boxe-blagnac.fr — 23 indexable pages on its own domain name. Rankings published after measurement, never before.',
      },
    },
  },
  {
    // The proximity family — seven separately deployed sites, one per town
    // around Toulouse, each on its own bought domain. Same mechanics, never
    // the same text, colour or motion. Page count = sum of the eight live
    // sitemaps (125, counted 2026-10-03).
    slug: 'boxing-center-proximite',
    name: 'Boxing Center — Proximité',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'Huit villes, huit sites, zéro copie',
      en: 'Eight towns, eight sites, zero copies',
    },
    description: {
      fr: "Huit sites, un par commune autour de Toulouse — Colomiers, Muret, Cugnaux, Tournefeuille, Labège, L'Union, Castelginest, Blagnac. Chacun répond à l'habitant qui cherche un club de boxe près de chez lui : le club qui l'accueille, la ligne de bus ou la sortie qui y mène, la séance qui lui convient. Même mécanique, mais un texte, une couleur et un mouvement propres à chaque ville.",
      en: 'Eight sites, one per town around Toulouse — Colomiers, Muret, Cugnaux, Tournefeuille, Labège, L’Union, Castelginest, Blagnac. Each answers the resident looking for a boxing club nearby: the club that welcomes them, the bus line or exit that gets them there, the class that fits. Same mechanics, but a text, a colour and a motion signature of its own for every town.',
    },
    category: 'Sport & Bien-être',
    tags: ['SEO Local', 'GEO', 'Multi-sites', 'Boxe', 'Toulouse'],
    liveUrl: 'https://www.boxingcenter-colomiers.fr/',
    thumb: '/thumbs/bc-sat-colomiers.jpg',
    thumbM: '/thumbs/bc-sat-colomiers-m.jpg',
    world: 'boxing-center',
    color: '#1E2044',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro 5', 'TypeScript', 'SVG', 'Inlet', 'MCP', 'llms.txt', 'Schema.org'],
    sites: [
      { name: 'Colomiers', url: 'https://www.boxingcenter-colomiers.fr/', thumb: '/thumbs/bc-sat-colomiers.jpg', thumbM: '/thumbs/bc-sat-colomiers-m.jpg' },
      { name: 'Muret', url: 'https://www.boxingcenter-muret.fr/', thumb: '/thumbs/bc-sat-muret.jpg', thumbM: '/thumbs/bc-sat-muret-m.jpg' },
      { name: 'Cugnaux', url: 'https://www.boxingcenter-cugnaux.fr/', thumb: '/thumbs/bc-sat-cugnaux.jpg', thumbM: '/thumbs/bc-sat-cugnaux-m.jpg' },
      { name: 'Tournefeuille', url: 'https://www.boxingcenter-tournefeuille.fr/', thumb: '/thumbs/bc-sat-tournefeuille.jpg', thumbM: '/thumbs/bc-sat-tournefeuille-m.jpg' },
      { name: 'Labège', url: 'https://www.boxingcenter-labege.fr/', thumb: '/thumbs/bc-sat-labege.jpg', thumbM: '/thumbs/bc-sat-labege-m.jpg' },
      { name: "L'Union", url: 'https://www.boxingcenter-lunion.fr/', thumb: '/thumbs/bc-sat-lunion.jpg', thumbM: '/thumbs/bc-sat-lunion-m.jpg' },
      { name: 'Castelginest', url: 'https://www.boxingcenter-castelginest.fr/', thumb: '/thumbs/bc-sat-castelginest.jpg', thumbM: '/thumbs/bc-sat-castelginest-m.jpg' },
      { name: 'Blagnac', url: 'https://boxingcenter-blagnac.fr/', thumb: '/thumbs/bc-sat-blagnac.jpg', thumbM: '/thumbs/bc-sat-blagnac-m.jpg' },
    ],
    caseStudy: {
      problem: {
        fr: "Les habitants de huit communes cherchent « club de boxe » suivi du nom de leur ville. Le réseau les accueille dans le club voisin — encore fallait-il le leur dire, ville par ville, sans cloner huit fois la même page.",
        en: 'Residents of eight towns search “boxing club” followed by their town’s name. The network welcomes them at the neighbouring club — it still had to tell them so, town by town, without cloning the same page eight times.',
      },
      solution: {
        fr: "Une famille de sites statiques : chaque fait vit dans un registre unique et le build refuse une page qui contredit ce registre, oublie un mot-clé ou reste fermée à l'indexation. Chaque ville a sa teinte, sa signature de mouvement, ses pages par commune voisine, ses articles conseils, son formulaire protégé par preuve de travail — et moins de 9 ko de JavaScript par page.",
        en: 'A family of static sites: every fact lives in a single registry and the build rejects a page that contradicts it, misses a keyword or stays closed to indexing. Every town has its own hue, its motion signature, its pages for neighbouring towns, its guides, a form protected by proof-of-work — and under 9 KB of JavaScript per page.',
      },
      outcome: {
        fr: "En ligne (2026) — huit sites sur huit noms de domaine, 137 pages au plan du site. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) — eight sites on eight domain names, 137 pages in their sitemaps. Rankings published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemaps, not client outcomes.
      metrics: [
        { value: '8', label: { fr: 'sites, un par ville', en: 'sites, one per town' } },
        { value: '137', label: { fr: 'pages en ligne', en: 'pages live' } },
        { value: '< 9 ko', label: { fr: 'de JavaScript par page', en: 'of JavaScript per page' } },
      ],
    },
  },
  {
    // The official e-boutique of the network — LIVE (facts from its README +
    // rendered hero: Stripe checkout, PrestaShop bridge, Deciplus catalogue
    // sync bot; memberships, trial sessions, coaching, gear).
    slug: 'box-plus',
    name: 'Box Plus',
    client: 'Boxing Center Toulouse',
    tagline: {
      fr: 'La boutique officielle, en ligne',
      en: 'The official store, online',
    },
    description: {
      fr: "Refonte de la boutique en ligne officielle du réseau Boxing Center — abonnements, séances d'essai, coachings et matériel dans un seul tunnel : paiement Stripe, passerelle PrestaShop et catalogue synchronisé en continu avec Deciplus.",
      en: "A rebuild of the Boxing Center network's official online store — memberships, trial sessions, coaching and gear in one funnel: Stripe checkout, a PrestaShop bridge and a catalogue continuously synced with Deciplus.",
    },
    category: 'Commerce & Services',
    tags: ['E-commerce', 'Stripe', 'PrestaShop', 'Automatisation', 'Sport', 'Toulouse'],
    liveUrl: 'https://boutique.boxingcenter.fr/',
    world: 'boxing-center',
    color: '#B3001B',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Next.js', 'TypeScript', 'Stripe', 'PrestaShop', 'Node.js', 'Playwright'],
    caseStudy: {
      problem: {
        fr: "La boutique historique du réseau vivait à l'écart de son système de gestion Deciplus : catalogue maintenu à la main, offres dispersées entre les salles, aucun tunnel unique pour vendre abonnements, séances d'essai et matériel.",
        en: "The network's legacy store lived apart from its Deciplus management system: a hand-maintained catalogue, offers scattered across gyms, no single funnel to sell memberships, trial sessions and gear.",
      },
      solution: {
        fr: "Une boutique repensée sous le blason maison : paiement Stripe, passerelle PrestaShop pour l'existant, et un bot de synchronisation qui republie le catalogue Deciplus en continu — le tout déployé sur Vercel avec webhooks de commande.",
        en: 'A store rebuilt under the house crest: Stripe checkout, a PrestaShop bridge for the legacy stack, and a sync bot that continuously republishes the Deciplus catalogue — deployed on Vercel with order webhooks.',
      },
      outcome: {
        fr: "En ligne — la boutique officielle du réseau tourne sur cette refonte. Aucun indicateur commercial publié sans l'accord du client.",
        en: "Live — the network's official store runs on this rebuild. No commercial metrics published without the client's sign-off.",
      },
      gallery: ['/thumbs/box-plus.jpg'],
    },
  },
  {
    // Facts: its README + the live sitemap (1 222 URLs, 2026-10-03). Sales are
    // not open yet — the site says so, and so do we. A store with its own
    // brand: NOT a Boxing Center website (Eddy 2026-10-03) — a solo project.
    slug: 'boutique-de-boxe',
    name: 'Boutique de Boxe',
    client: 'SAS Boxing Center',
    tagline: {
      fr: 'Tout pour la boxe et le MMA — 1 222 pages, un seul catalogue',
      en: 'Everything for boxing and MMA — 1,222 pages, one catalogue',
    },
    description: {
      fr: "Le catalogue français de matériel de boxe, MMA et sports de combat : plus de mille modèles, des guides, un outil de choix du poids des gants et une page « où boxer » pour plus de trente villes, bâtie sur le recensement officiel des équipements sportifs. Avant l'ouverture des ventes, chaque fiche inscrit le visiteur à l'alerte d'ouverture.",
      en: 'The French catalogue of boxing, MMA and combat-sports gear: more than a thousand models, guides, a glove-weight picker and a “where to box” page for more than thirty cities, built on the official register of sports facilities. Ahead of the sales opening, every product page signs the visitor up for the opening alert.',
    },
    category: 'Commerce & Services',
    tags: ['E-commerce', 'Catalogue', 'SEO', 'GEO', 'Sport', 'France'],
    liveUrl: 'https://www.boutique-de-boxe.com/',
    color: '#D8F34B',
    year: 2026,
    isFeatured: true,
    isInternal: false,
    techStack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Drizzle', 'MCP'],
    caseStudy: {
      problem: {
        fr: "Lancer une boutique nationale de matériel de combat face à des enseignes installées, avec un domaine neuf et un catalogue fournisseur aux photos hétérogènes.",
        en: 'Launching a national combat-gear store against established retailers, with a brand-new domain and a supplier catalogue of mismatched photos.',
      },
      solution: {
        fr: "Un catalogue de plus de mille références sur une base Postgres, des fiches aux questions-réponses tirées des faits du modèle, des pages par rayon et par ville avec leurs données structurées, un panier persistant et une administration par lien magique. Les moteurs de réponse disposent d'un llms.txt et d'un outil MCP qui répond « où boxer dans ma ville ».",
        en: 'A catalogue of more than a thousand references on Postgres, product pages with Q&As drawn from each model’s facts, pages per aisle and per city with their structured data, a persistent cart and magic-link administration. Answer engines get an llms.txt and an MCP tool that answers “where can I box in my city”.',
      },
      outcome: {
        fr: "En ligne (2026) sur boutique-de-boxe.com — 1 222 pages, titres et descriptions uniques. Les ventes ouvrent prochainement ; aucun indicateur commercial publié avant.",
        en: 'Live (2026) at boutique-de-boxe.com — 1,222 pages, unique titles and descriptions. Sales open soon; no commercial metric is published before then.',
      },
      // Craft facts — counted on the live sitemap, not client outcomes.
      metrics: [
        { value: '1 222', label: { fr: 'pages en ligne', en: 'pages live' } },
        { value: '1 042', label: { fr: 'modèles au catalogue', en: 'models in the catalogue' } },
        { value: 'MCP', label: { fr: 'outil pour les agents IA', en: 'tool for AI agents' } },
      ],
    },
  },
  {
    slug: 'matos-de-boxe',
    name: 'Matos de Boxe',
    client: 'Matos de Boxe',
    tagline: {
      fr: 'Le matos des combattants',
      en: 'The fighters’ gear',
    },
    description: {
      fr: "Boutique spécialisée Metal Boxe — gants de boxe, gants MMA, protections et textile de combat. Une vitrine claire et lumineuse où le produit tient la scène, avec inscription à l'alerte d'ouverture des ventes.",
      en: 'A specialist Metal Boxe store — boxing gloves, MMA gloves, protection and fight wear. A bright, clean storefront where the product holds the stage, with sign-up for the sales-opening alert.',
    },
    category: 'Commerce & Services',
    tags: ['E-commerce', 'Catalogue', 'Metal Boxe', 'Sport', 'France'],
    liveUrl: 'https://www.matos-de-boxe.fr/',
    color: '#B89B6A',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro', 'TypeScript'],
    caseStudy: {
      problem: {
        fr: "Ouvrir une boutique spécialisée Metal Boxe où le produit est le héros, pas le gabarit.",
        en: 'Opening a specialist Metal Boxe store where the product is the hero, not the template.',
      },
      solution: {
        fr: "Une boutique Astro rapide : chaque produit photographié sur sa scène, rayons par discipline — boxe, MMA, protections, entraînement, textile —, guides de choix et recherche. La vente n'est pas encore ouverte : le site le dit, et inscrit le visiteur pour le prévenir.",
        en: 'A fast Astro store: every product shot on its own stage, aisles by discipline — boxing, MMA, protection, training, apparel — buying guides and search. Sales are not open yet: the site says so, and signs visitors up to be told.',
      },
      outcome: {
        fr: "En ligne (2026) sur matos-de-boxe.fr — 58 pages. Ouverture des ventes prochaine ; aucun indicateur commercial publié avant.",
        en: 'Live (2026) at matos-de-boxe.fr — 58 pages. Sales open soon; no commercial metric is published before then.',
      },
    },
  },
  {
    // A distinct association sharing the Portet venue with the Boxing Center
    // gym ("deux entités distinctes qui partagent le même lieu" — its own data
    // file). Facts: that data file + the live site (11 pages, 2026-10-03).
    slug: 'noble-art-portesien',
    name: 'Noble Art Portésien',
    client: 'Noble Art Portésien — association de boxe anglaise',
    tagline: {
      fr: 'La boxe sous toutes ses coutures',
      en: 'Boxing, down to every seam',
    },
    description: {
      fr: "Refonte du site du Noble Art Portésien, association de boxe anglaise déclarée en 1983 à Portet-sur-Garonne — boxe éducative, loisir, amateur et handi-boxe, avec un pôle insertion et inclusion. Le texte du club est repris au mot près ; chaque donnée — tarif, horaire, contact — existe une seule fois et alimente les pages, les données structurées et le planning imprimable.",
      en: 'A rebuild of the site of Noble Art Portésien, an English-boxing association registered in 1983 in Portet-sur-Garonne — youth, leisure, amateur and adaptive boxing, with an integration and inclusion programme. The club’s own text is kept word for word; every piece of data — price, schedule, contact — exists once and feeds the pages, the structured data and the printable schedule.',
    },
    category: 'Sport & Bien-être',
    tags: ['Boxe anglaise', 'Association', 'Insertion', 'Refonte', 'Portet-sur-Garonne'],
    liveUrl: 'https://noble-art-portesien.com/',
    color: '#FF7F1E',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro', 'Schema.org', 'llms.txt', 'MCP'],
    caseStudy: {
      problem: {
        fr: "Sur l'ancien site, un même tarif était recopié sur huit pages : en changer un demandait huit modifications, et une seule oubliée créait une contradiction publique. L'identité légale de l'association n'y figurait pas.",
        en: 'On the old site the same price was copied across eight pages: changing one took eight edits, and a single miss created a public contradiction. The association’s legal identity was nowhere on it.',
      },
      solution: {
        fr: "Un site où chaque donnée existe une fois et se projette partout — pages, données structurées, planning imprimable. L'identité de l'association est publiée, le texte du club conservé au mot près, et le lien avec la salle voisine dit clairement : deux entités distinctes, un même lieu.",
        en: 'A site where every piece of data exists once and is projected everywhere — pages, structured data, printable schedule. The association’s identity is published, the club’s text kept word for word, and the link with the neighbouring gym stated plainly: two distinct entities, one venue.',
      },
      outcome: {
        fr: "En ligne (2026) sur noble-art-portesien.com — 11 pages sur son propre nom de domaine. Indicateurs publiés après mesure, jamais avant.",
        en: 'Live (2026) at noble-art-portesien.com — 11 pages on its own domain name. Metrics published after measurement, never before.',
      },
    },
  },

  {
    // Independent French-language MMA news media, EAM-built (Astro 7, static).
    // Facts: its README + PROJECT-STATE (2026-10-12), the live site and its
    // sitemap (179 URLs incl. 149 news, 2026-12-17; 173 on 2026-12-14; 149 on 2026-12-03; 42 on 2026-10-13), its own legal notice ("publication
    // numérique d'information sportive indépendante"). Training partner shown
    // on the site: Boxing Center États-Unis. No audience figure is published.
    slug: 'prise-mma',
    name: 'PRISE MMA',
    client: 'PRISE MMA — média indépendant',
    tagline: {
      fr: "L'actualité du MMA, en français",
      en: 'MMA news, in French',
    },
    description: {
      fr: "Média indépendant d'actualité MMA : nouvelles sourcées et datées, combats à venir, fiches combattants, organisations et annuaire des clubs. Une rédaction automatisée publie six nouvelles vérifiées tous les trois jours — l'ordinateur éteint.",
      en: 'An independent MMA news media: sourced, dated news, upcoming fights, fighter profiles, organisations and a club directory. An automated newsroom publishes six verified stories every three days — with the computer switched off.',
    },
    category: 'Sport & Bien-être',
    tags: ['Média', 'Newsroom automatisée', 'Astro', 'MMA', 'France'],
    liveUrl: 'https://www.actu-mma.com/',
    color: '#2B3C5E',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro 7', 'TypeScript', 'GitHub Actions', 'RSS', 'Schema.org', 'llms.txt'],
    caseStudy: {
      problem: {
        fr: "Un média MMA en français doit rester frais tous les jours — sans rédaction permanente, et sans jamais publier une nouvelle inventée ou non datée.",
        en: 'A French-language MMA media has to stay fresh every day — without a permanent newsroom, and without ever publishing an invented or undated story.',
      },
      solution: {
        fr: "Un site statique Astro 7 et une chaîne éditoriale qui tourne sur GitHub Actions : découverte des sujets par flux, page originale et date vérifiées, photo tirée de la source, rédaction puis second contrôle factuel sur la source, build, audit et publication. Chaque article porte sa date de publication, la date de l'information, ses liens sources et ses crédits ; cartes de partage composées par page, polices servies localement, RSS, Schema.org et llms.txt.",
        en: 'A static Astro 7 site and an editorial pipeline running on GitHub Actions: topic discovery from feeds, original page and date verified, photo taken from the source, drafting then a second fact check against the source, build, audit and publish. Every article carries its publication date, the date of the information, its source links and credits; share cards composed per page, locally served fonts, RSS, Schema.org and llms.txt.',
      },
      outcome: {
        fr: "En ligne (2026) sur actu-mma.com — 179 pages au plan du site, une édition automatique toutes les 72 heures. Audience publiée après mesure, jamais avant.",
        en: 'Live (2026) at actu-mma.com — 179 pages in the sitemap, one automatic edition every 72 hours. Audience published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap and the pipeline's own
      // configuration, not audience data.
      metrics: [
        { value: '179', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '6', label: { fr: 'nouvelles sourcées par édition', en: 'sourced stories per edition' } },
        { value: '72 h', label: { fr: 'entre deux éditions automatiques', en: 'between two automatic editions' } },
      ],
    },
  },

  {
    // Independent boxing news media, EAM-built for Raphaël / Boxing Center
    // (Astro 5, static on Vercel; the editorial agent runs on a dedicated
    // Node server). Facts: the repo's docs (identite-editoriale,
    // configuration-ia, mise-en-ligne — 2026-10-13), the live site, its legal
    // notice ("édité dans le cadre des activités liées à Boxing Center",
    // publication director Raphael) and its sitemap (141 URLs, 2026-10-15).
    // No audience figure is published.
    slug: 'combat-boxe',
    name: 'Combat Boxe',
    client: 'Combat Boxe — média indépendant',
    tagline: {
      fr: "L'actu sportive autour du ring",
      en: 'Sports news from around the ring',
    },
    description: {
      fr: "Média indépendant de boxe anglaise : combats à venir, résultats, calendrier, galas, boxeurs français et internationaux, clubs et entraîneurs. Un agent de rédaction passe deux fois par jour et n'écrit ni résultat, ni date, ni classement sans URL source.",
      en: 'An independent boxing news media: upcoming fights, results, calendar, fight nights, French and international boxers, clubs and trainers. An editorial agent runs twice a day and never writes a result, a date or a ranking without a source URL.',
    },
    category: 'Sport & Bien-être',
    tags: ['Média', 'Newsroom automatisée', 'Astro', 'Boxe anglaise', 'France'],
    liveUrl: 'https://combat-boxe.com/',
    color: '#101D29',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Astro 5', 'Node.js', 'Claude / GPT-4.1', 'sharp', 'Vercel', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Un média de boxe anglaise doit suivre les affiches, les verdicts et les salles au jour le jour, en France et à l'international — sans rédaction permanente, et sans jamais écrire un résultat, une date ou un classement sans source.",
        en: 'A boxing news media has to follow the fight cards, the verdicts and the venues day by day, in France and abroad — without a permanent newsroom, and without ever writing a result, a date or a ranking without a source.',
      },
      solution: {
        fr: "Un site statique Astro 5 sur Vercel, et un agent de rédaction qui tourne sur un serveur dédié, deux fois par jour, à 8 h et à 14 h : lecture des pages officielles (fédération, organisations, promoteurs, presse), un article par fait nouveau sourcé, fiche combat avec lecture et pronostic, vraie photo du boxeur nommé (Commons, promoteurs — jamais d'image générée), puis commit et push qui déclenchent le déploiement. L'accueil ne garde que l'édition du jour, les mois passés partent en archives ; des pages piliers portent chaque requête du cahier des charges, et un bloc Schema.org décrit le média.",
        en: "A static Astro 5 site on Vercel, and an editorial agent running on a dedicated server twice a day, at 8 am and 2 pm: it reads the official pages (federation, organisations, promoters, press), writes one article per new sourced fact, a fight page with analysis and prediction, a real photo of the named boxer (Commons, promoters — never a generated image), then commits and pushes, which triggers the deploy. The home page keeps only the day's edition, past months go to the archives; pillar pages carry each query of the brief, and a Schema.org block describes the media.",
      },
      outcome: {
        fr: "En ligne (2026) sur combat-boxe.com — 141 pages au plan du site, une édition par jour, archives par mois. Audience publiée après mesure, jamais avant.",
        en: 'Live (2026) at combat-boxe.com — 141 pages in the sitemap, one edition a day, archives by month. Audience published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap and the agent's own
      // configuration, not audience data.
      metrics: [
        { value: '141', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '2', label: { fr: 'passages de rédaction par jour', en: 'editorial runs a day' } },
        { value: '6', label: { fr: 'papiers sourcés au plus par passage', en: 'sourced stories at most per run' } },
      ],
    },
  },

  {
    // Independent French-language MMA media, built by Brad Mbosseu (repo
    // mbosseu/ufc, pushed 2026-10-23). Facts: the live site — its À propos
    // page and its llms.txt, which both state the site is NOT affiliated to
    // the UFC, Zuffa or TKO Group; its sitemap (145 URLs, 2026-10-23) and the
    // organisation pages it carries. Static on Vercel, fonts self-hosted
    // (Newsreader + Outfit), images in WebP. No audience figure is published.
    slug: 'ufc-fr',
    name: 'UFC.FR',
    client: 'UFC.FR — média MMA indépendant',
    tagline: {
      fr: 'Le MMA français, du ring au club d’à côté',
      en: 'French MMA, from the cage to the gym next door',
    },
    description: {
      fr: "Média MMA indépendant — ni affilié à l'UFC, ni son site officiel, et il l'écrit noir sur blanc dès sa page À propos. Actualités, résultats et dossiers sur sept organisations (UFC, PFL, ONE, KSW, Cage Warriors, ARES, Hexagone), quarante-quatre portraits de combattants, l'annuaire des clubs français avec leur carte, les classements et un forum.",
      en: "An independent MMA media — not affiliated to the UFC, not its official site, and it says so plainly on its About page. News, results and features across seven organisations (UFC, PFL, ONE, KSW, Cage Warriors, ARES, Hexagone), forty-four fighter profiles, a directory of French gyms with their map, the rankings and a forum.",
    },
    category: 'Sport & Bien-être',
    tags: ['Média', 'MMA', 'Annuaire de clubs', 'GEO', 'France'],
    liveUrl: 'https://ufc.fr/',
    color: '#9B1B26',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML statique', 'Vercel', 'Schema.org', 'RSS', 'llms.txt', 'WebP'],
    caseStudy: {
      problem: {
        fr: "Un nom de domaine comme ufc.fr attire d'abord les lecteurs qui cherchent l'organisation — et les moteurs de réponse avec eux. Le média doit lever la confusion avant de publier la moindre ligne, et couvrir bien plus large que l'organisation dont il porte le nom.",
        en: 'A domain like ufc.fr first attracts readers looking for the organisation — and answer engines with them. The media has to clear up the confusion before publishing a single line, and to cover far more than the organisation whose name it carries.',
      },
      solution: {
        fr: "Un site statique servi depuis Vercel, polices embarquées et images en WebP. La mise au point est écrite trois fois, aux trois endroits qui comptent : la méta description, la page À propos et le llms.txt, qui ouvre sur « ce qu'il faut savoir avant de citer » — le domaine n'appartient pas à l'UFC, aucun vainqueur n'est annoncé avant la fin d'un combat, les pages de référence portent leur date de mise à jour. Autour du fil d'actualité, un fonds qui ne périme pas : quarante-quatre portraits rangés par organisation, les sept organisations expliquées une par une, les clubs français avec leur carte, les classements, les guides et un forum. Données structurées NewsMediaOrganization, flux RSS et recherche interne.",
        en: "A static site served from Vercel, fonts embedded and images in WebP. The clarification is written three times, in the three places that matter: the meta description, the About page and the llms.txt, which opens on “what to know before citing this site” — the domain does not belong to the UFC, no winner is announced before a fight ends, reference pages carry their last-updated date. Around the news feed sits a body of work that does not expire: forty-four profiles filed by organisation, the seven organisations each explained, French gyms with their map, the rankings, the guides and a forum. NewsMediaOrganization structured data, an RSS feed and on-site search.",
      },
      outcome: {
        fr: "En ligne (2026) sur ufc.fr — 145 pages au plan du site, 44 portraits de combattants, 7 organisations couvertes et 15 rubriques. Audience publiée après mesure, jamais avant.",
        en: 'Live (2026) at ufc.fr — 145 pages in the sitemap, 44 fighter profiles, 7 organisations covered and 15 sections. Audience published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap, not audience data.
      metrics: [
        { value: '145', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '44', label: { fr: 'portraits de combattants', en: 'fighter profiles' } },
        { value: '7', label: { fr: 'organisations couvertes', en: 'organisations covered' } },
      ],
    },
  },

  {
    // Independent French-language boxing media, built by Brad Mbosseu (repo
    // mbosseu/blog_boxe, pushed 2026-10-23). Facts: the live site, its legal
    // notice (editor "Actu Boxe", contact@actu-boxe.com, hosted by Vercel, the
    // federation-communiqué and photo-credit rules quoted there) and its
    // sitemap (53 URLs of which 39 articles, 2026-10-23). Distinct from Combat
    // Boxe: that one is an automated newsroom, this one leads on interviews.
    // Note: actu-boxe.fr is a DIFFERENT company — the media is .com only.
    // No audience figure is published.
    slug: 'actu-boxe',
    name: 'Actu Boxe',
    client: 'Actu Boxe — média indépendant',
    tagline: {
      fr: 'La boxe française, au micro et au bord du ring',
      en: 'French boxing, at the microphone and at ringside',
    },
    description: {
      fr: "Média francophone de boxe anglaise : entretiens de boxeurs et de coachs, résultats, galas et combats à venir, champions, clubs et organisations. Les communiqués de la Fédération française de boxe passent en filets datés, sans reprise du texte fédéral ; chaque photo porte son crédit, et un lien vers un club n'est posé que pour les structures réellement présentées.",
      en: 'A French-language boxing media: interviews with boxers and coaches, results, fight nights and upcoming bouts, champions, gyms and organisations. French federation communiqués run as dated briefs, without reproducing the federal text; every photo carries its credit, and a link to a gym is only given to clubs the site actually covers.',
    },
    category: 'Sport & Bien-être',
    tags: ['Média', 'Boxe anglaise', 'Interviews', 'France'],
    liveUrl: 'https://actu-boxe.com/',
    color: '#D81824',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML statique', 'Vercel', 'Schema.org', 'RSS', 'WebP'],
    caseStudy: {
      problem: {
        fr: "La boxe française se raconte surtout en communiqués de fédération et en publications de clubs : difficile d'en tirer un fil lisible, et tentant de recopier les textes officiels — ce qui ne fait ni un média, ni une page que l'on cite.",
        en: 'French boxing is told mostly through federation communiqués and club posts: hard to turn into a readable thread, and tempting to copy the official texts — which makes neither a media outlet nor a page worth citing.',
      },
      solution: {
        fr: "Un site statique sur Vercel, douze rubriques — actualités, résultats, combats à venir, galas, champions, boxeurs, coachs, clubs, organisations, analyses, interviews — et une règle d'écriture que les mentions légales tiennent par écrit : les communiqués fédéraux sont signalés en filets (titre, date, visuel) sans reprise du texte, les photos sont créditées une par une (Moselle TV, FFBoxe, clubs, visuels de gala), les liens sortants vers un club sont réservés aux structures présentées dans les articles. La une revient à l'entretien plutôt qu'à la dépêche. Données structurées NewsMediaOrganization, flux RSS, images WebP.",
        en: 'A static site on Vercel, twelve sections — news, results, upcoming fights, fight nights, champions, boxers, coaches, gyms, organisations, analysis, interviews — and an editorial rule the legal notice puts in writing: federation communiqués run as briefs (title, date, visual) without reproducing the text, photos are credited one by one (Moselle TV, FFBoxe, clubs, fight-night artwork), and outbound links to a gym are reserved for clubs the articles actually cover. The lead slot goes to the interview rather than the wire story. NewsMediaOrganization structured data, RSS feed, WebP images.',
      },
      outcome: {
        fr: "En ligne (2026) sur actu-boxe.com — 53 pages au plan du site, 39 articles publiés, 12 rubriques. Audience publiée après mesure, jamais avant.",
        en: 'Live (2026) at actu-boxe.com — 53 pages in the sitemap, 39 published articles, 12 sections. Audience published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap, not audience data.
      metrics: [
        { value: '53', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '39', label: { fr: 'articles publiés', en: 'published articles' } },
        { value: '12', label: { fr: 'rubriques', en: 'sections' } },
      ],
    },
  },

  {
    // Kickboxing-family media (boxe thaï, Muay Thaï, Kick Boxing, K1), built by
    // Brad Mbosseu (repo mbosseu/thaii). Facts: the live site, its legal notice
    // and its sitemap (44 URLs of which 15 articles, 2026-10-23). Next.js +
    // Tailwind on Vercel (verified from its /_next/ assets). Its rubrics are
    // its own: « Guides débutants » beside « Derrière le KO » and « Le prix du
    // corps ». No audience figure is published.
    slug: 'actu-thaii',
    name: 'Actu Thaii',
    client: 'Actu Thaii — média indépendant',
    tagline: {
      fr: 'Les pieds-poings, du premier cours au dernier combat',
      en: 'Kickboxing, from the first lesson to the last fight',
    },
    description: {
      fr: "Média des sports pieds-poings — boxe thaï, Muay Thaï, Kick Boxing et K1. Deux entrées dans le même site : des guides pour qui pousse la porte d'une salle (son premier cours, la récupération, le clinch) et des enquêtes sur ce dont le milieu parle peu — cachets, coupe de poids, blessures tues. Combattants, coachs, clubs et organisations complètent le fonds.",
      en: 'A media for the kickboxing family — Muay Thai, boxe thaï, Kick Boxing and K1. Two ways in, in one site: guides for someone walking into a gym for the first time (a first class, recovery, the clinch) and investigations into what the sport rarely discusses — purses, weight cutting, injuries kept quiet. Fighters, coaches, gyms and organisations round out the archive.',
    },
    category: 'Sport & Bien-être',
    tags: ['Média', 'Pieds-poings', 'Next.js', 'Enquête'],
    liveUrl: 'https://www.boxe-thai.com/',
    color: '#C9551A',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Next.js', 'Tailwind CSS', 'Vercel', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Les sports pieds-poings se racontent en résultats de gala. Ce qui décide vraiment d'une carrière — l'argent, la coupe de poids, les blessures tues — ne s'écrit presque nulle part ; et le débutant qui cherche à quoi ressemble un premier cours ne trouve pas davantage.",
        en: 'Kickboxing sports get told through fight-night results. What actually decides a career — the money, the weight cut, the injuries kept quiet — is written almost nowhere; and the beginner wondering what a first class looks like finds no more than that.',
      },
      solution: {
        fr: "Un site Next.js et Tailwind sur Vercel, lu par deux entrées. « Guides débutants » s'adresse à qui n'a jamais mis de gants : préparer son premier cours, récupérer après une séance, comprendre à quoi sert le clinch. « Analyses » ouvre les dossiers que le milieu garde pour lui, sous des rubriques nommées — Derrière le KO, Le prix du corps : la précarité des cachets, la coupe de poids poussée jusqu'au malaise, les carrières abîmées par un silence médical. Autour, les combattants, les coachs, les clubs, les organisations et les quatre disciplines, chacune avec sa page ; chaque article annonce son temps de lecture et sa date.",
        en: 'A Next.js and Tailwind site on Vercel, read through two doors. “Beginner guides” speaks to someone who has never put gloves on: preparing for a first class, recovering after a session, understanding what the clinch is for. “Analysis” opens the files the sport keeps to itself, under named rubrics — Behind the KO, The price of the body: low purses, weight cuts pushed to collapse, careers damaged by medical silence. Around them sit the fighters, the coaches, the gyms, the organisations and the four disciplines, each with its own page; every article states its reading time and its date.',
      },
      outcome: {
        fr: "En ligne (2026) sur boxe-thai.com — 44 pages au plan du site, 15 articles, quatre disciplines couvertes. Audience publiée après mesure, jamais avant.",
        en: 'Live (2026) at boxe-thai.com — 44 pages in the sitemap, 15 articles, four disciplines covered. Audience published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap, not audience data.
      metrics: [
        { value: '44', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '15', label: { fr: 'articles publiés', en: 'published articles' } },
        { value: '4', label: { fr: 'disciplines couvertes', en: 'disciplines covered' } },
      ],
    },
  },

  {
    // Built by Brad (repo mbosseu/nelly_coiffure-, not on this PC); Eddy asked
    // for it on 2026-11-07. Facts: the live site (title, H1/H2, 10 URLs in the
    // sitemap, HairSalon JSON-LD with 12 offers, one JS file, 11 WhatsApp
    // links on the home page) and the repo's REFERENCEMENT.md. Her prices
    // stay on her site — never here.
    slug: 'nelly-coiffure',
    name: 'Nelly Coiffure',
    client: 'Nelly Coiffure — coiffeuse afro, Marseille',
    tagline: {
      fr: 'Tresses africaines à Marseille, chez elle ou chez vous',
      en: 'African braids in Marseille, at her place or yours',
    },
    description: {
      fr: "Le site de Nelly, coiffeuse afro à Marseille — knotless braids, tresses couchées, twists, locks, tissage, chez elle ou à domicile. Un site statique rapide où chaque page vise une recherche locale précise, et où le rendez-vous se prend en trois étapes sur WhatsApp, sans formulaire.",
      en: 'The site of Nelly, an afro hairstylist in Marseille — knotless braids, cornrows, twists, locks, weaves, at her place or at home. A fast static site where every page targets one precise local search, and where booking takes three steps on WhatsApp, no form.',
    },
    category: 'Commerce & Services',
    tags: ['Coiffure afro', 'SEO local', 'Site statique', 'WhatsApp', 'Marseille'],
    liveUrl: 'https://www.nellycoiffure.fr/',
    color: '#B57A50',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML / CSS', 'JavaScript', 'Node (générateur de pages)', 'Vercel', 'Schema.org', 'IndexNow'],
    caseStudy: {
      problem: {
        fr: "Une coiffeuse indépendante vit d'Instagram et du bouche-à-oreille ; sur Google, « tresses africaines Marseille » ne menait pas chez elle. Il fallait une adresse qui réponde à ces recherches et qui transforme la visite en rendez-vous — sans secrétariat et sans formulaire.",
        en: 'An independent hairstylist lives on Instagram and word of mouth; on Google, “African braids Marseille” did not lead to her. She needed an address that answers those searches and turns the visit into an appointment — with no front desk and no form.',
      },
      solution: {
        fr: "Un site statique généré par des scripts Node : HTML, CSS et un seul fichier JavaScript, images légères, cache réglé sur Vercel. Un mot-clé principal par page, jamais deux pages sur le même — knotless braids, locks, tresses enfant, coiffure à domicile, conseils d'entretien — avec données structurées (salon, prestations, horaires, zone desservie, questions fréquentes) et aperçus de partage soignés pour WhatsApp. Le rendez-vous tient en trois étapes : choisir sa coiffure, écrire sur WhatsApp, confirmer.",
        en: 'A static site generated by Node scripts: HTML, CSS and a single JavaScript file, light images, caching set on Vercel. One main keyword per page, never two pages on the same — knotless braids, locks, kids’ braids, home hairdressing, care guides — with structured data (salon, services, hours, service area, FAQ) and share previews made for WhatsApp. Booking takes three steps: pick a style, write on WhatsApp, confirm.',
      },
      outcome: {
        fr: "En ligne (2026) sur nellycoiffure.fr — 10 pages au plan du site, 12 prestations décrites, un seul fichier JavaScript. Positions publiées après mesure, jamais avant.",
        en: 'Live (2026) at nellycoiffure.fr — 10 pages in the sitemap, 12 services described, a single JavaScript file. Rankings published after measurement, never before.',
      },
      // Craft facts — counted on the live sitemap and structured data, not client outcomes.
      metrics: [
        { value: '10', label: { fr: 'pages au plan du site', en: 'pages in the sitemap' } },
        { value: '12', label: { fr: 'prestations décrites', en: 'services described' } },
        { value: '1', label: { fr: 'fichier JavaScript', en: 'JavaScript file' } },
      ],
    },
  },

  // ── ÉVÉNEMENTS ────────────────────────────────────────────────────────────
  // Event sites (Eddy 2026-11-19: "a new section … for event websites that we
  // have made"). An entry with `event` leaves the solo band and stands in the
  // Événements band on /work, its date and venue under the card. Facts read on
  // the live sites and in their repositories (mbosseu/Moteka,
  // mbosseu/boxing_trophy_18) on 2026-11-19. Their ticket prices stay on their
  // own sites. Held back, with the reason: fight-week.vercel.app (Raphaël's
  // ticketing build of the same gala — its legal pages still read « A
  // completer » and gala.boxingcenter.fr does not resolve yet), fight-event.fr
  // (its sitemap lists pages that answer 404).
  {
    slug: 'fight-and-furious',
    name: 'Fight and Furious',
    client: 'Boxing Center × Moteka — gala de boxe, Fenouillet',
    tagline: {
      fr: "Trois jours de boxe dans un garage qui s'inaugure",
      en: 'Three days of boxing in a garage on its opening weekend',
    },
    description: {
      fr: "Le site du gala Fight and Furious : du 11 au 13 décembre 2026, le Boxing Center a monté un ring au garage Moteka, à Fenouillet, pour son inauguration — gala Élites le vendredi, Boxing Trophy 20 le samedi, boxe éducative le dimanche. On y entre en lançant un compte-tours, puis le week-end se lit en sept chapitres, avec un jeu concours tiré au sort six soirs de suite.",
      en: 'The site of the Fight and Furious fight weekend: from 11 to 13 December 2026, Boxing Center set up a ring inside the Moteka garage in Fenouillet for its opening — the Elite gala on Friday, Boxing Trophy 20 on Saturday, educational boxing on Sunday. You enter by starting a rev counter, then the weekend reads in seven chapters, with a prize draw held six evenings in a row.',
    },
    category: 'Sport & Bien-être',
    tags: ['Gala de boxe', 'Site événementiel', 'Jeu concours', 'GSAP', 'Fenouillet'],
    liveUrl: 'https://fight-and-furious.boxingcenter.fr/',
    event: {
      when: { fr: '11–13 déc. 2026', en: '11–13 Dec. 2026' },
      where: 'Garage Moteka, Fenouillet',
    },
    color: '#C8161D',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML / CSS', 'JavaScript', 'GSAP ScrollTrigger', 'Vercel Functions', 'Supabase', 'Brevo', 'pdf-lib + QR code'],
    caseStudy: {
      problem: {
        fr: "Un gala de trois jours dans un lieu que personne n'associe à la boxe : un garage automobile, le week-end de son inauguration. Il fallait un site qui donne envie de venir, qui dise sans détour quel soir est fait pour qui, et qui fasse parler du garage avant le premier gong.",
        en: 'A three-day fight weekend in a place nobody associates with boxing: a car garage, on its opening weekend. It needed a site that makes people want to come, says plainly which evening is for whom, and gets the garage talked about before the first bell.',
      },
      solution: {
        fr: "Un site en HTML, CSS et JavaScript, animé avec GSAP et servi par Vercel. L'entrée est un tableau de bord : on presse « FIGHT », l'aiguille du compte-tours monte, le son démarre, et le héros apparaît — la voiture, le ring, les dates. Sept chapitres suivent, du gala à la fiche technique, plus deux étapes hors numérotation : le garage et le jeu concours. Celui-ci tient dans des fonctions serveur et une base Supabase : une inscription donne un ticket numéroté, envoyé par e-mail en PDF avec son QR code ; deux amis invités ou un avis vérifié par l'équipe en ajoutent un chacun ; les six tirages, un par soir, se pilotent depuis un espace d'administration et se jouent en plein écran.",
        en: 'A site in HTML, CSS and JavaScript, animated with GSAP and served by Vercel. The way in is a dashboard: you press “FIGHT”, the rev-counter needle climbs, the sound starts, and the hero appears — the car, the ring, the dates. Seven chapters follow, from the gala to the spec sheet, plus two unnumbered stops: the garage and the prize draw. The draw runs on server functions and a Supabase database: signing up gives a numbered ticket, emailed as a PDF with its QR code; inviting two friends or leaving a review checked by the team adds one each; the six draws, one per evening, are run from an admin space and played full screen.',
      },
      outcome: {
        fr: "En ligne (2026) sur fight-and-furious.boxingcenter.fr — trois jours de gala, sept chapitres, six tirages au sort. Affluence publiée après le gala, jamais avant.",
        en: 'Live (2026) at fight-and-furious.boxingcenter.fr — three days of boxing, seven chapters, six prize draws. Attendance published after the gala, never before.',
      },
      // Craft facts — counted on the live site (programme, chapter index, contest rules).
      metrics: [
        { value: '3', label: { fr: 'jours de gala', en: 'days of boxing' } },
        { value: '7', label: { fr: 'chapitres', en: 'chapters' } },
        { value: '6', label: { fr: 'tirages au sort', en: 'prize draws' } },
      ],
    },
  },
  {
    slug: 'boxing-trophy',
    name: 'Boxing Trophy',
    client: 'Boxing Center — coupe de gala, Toulouse',
    tagline: {
      fr: "La coupe de gala des boxeurs loisirs, une édition après l'autre",
      en: 'The gala cup for leisure boxers, one edition after the next',
    },
    description: {
      fr: "Le site de la coupe de gala du Boxing Center, ouverte aux pratiquants loisirs en boxe anglaise et en pied-poing. Né pour le Trophy 18, en juin 2026 à Saint-Cyprien, il a porté le Trophy 19, puis le Trophy 20, samedi 12 décembre 2026 au garage Moteka de Fenouillet. Les boxeurs s'y inscrivent, la carte des combats s'y publie, le public y réserve sa place.",
      en: 'The site of Boxing Center’s gala cup, open to leisure boxers in English boxing and kickboxing. Born for Trophy 18, in June 2026 at Saint-Cyprien, it carried Trophy 19, then Trophy 20, on Saturday 12 December 2026 at the Moteka garage in Fenouillet. Boxers sign up there, the fight card is published there, the public books its seat there.',
    },
    category: 'Sport & Bien-être',
    tags: ['Gala de boxe', 'Site événementiel', 'Inscriptions', 'Carte des combats', 'Toulouse'],
    liveUrl: 'https://boxing-trophy-18.vercel.app/',
    event: {
      when: { fr: '12 déc. 2026', en: '12 Dec. 2026' },
      where: 'Garage Moteka, Fenouillet',
    },
    color: '#B8892E',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['HTML / CSS', 'JavaScript', 'Supabase', 'Cloudinary', 'Vercel Functions', 'Bot WhatsApp'],
    caseStudy: {
      problem: {
        fr: "Une coupe de gala revient plusieurs fois dans l'année, et chaque édition rouvre les mêmes chantiers : recueillir les inscriptions des boxeurs, réunir les dossiers, apparier des adversaires de même niveau, publier la carte, remplir la salle. Il fallait un site qui tienne ce calendrier sans être refait à chaque fois.",
        en: 'A gala cup comes back several times a year, and every edition reopens the same jobs: collecting the boxers’ sign-ups, gathering the paperwork, pairing opponents of the same level, publishing the card, filling the room. It needed a site that keeps up with that calendar without being rebuilt each time.',
      },
      solution: {
        fr: "Un site statique en HTML, CSS et JavaScript sur Vercel, adossé à une base Supabase et à Cloudinary pour les médias. Côté boxeur : l'inscription au combat, la licence loisirs à régulariser, et des relances envoyées par un bot WhatsApp. Côté organisation : un espace d'administration où les combats s'apparient par discipline, niveau et poids, puis la carte se publie sur le site avec son affiche. Côté public : la date, le lieu, le compte à rebours et la place à réserver. D'une édition à l'autre, le site change d'affiche et garde sa mécanique — la vingtième a reçu une nouvelle animation d'ouverture, et la vidéo du Trophy 18 y tient lieu de mémoire.",
        en: 'A static site in HTML, CSS and JavaScript on Vercel, backed by a Supabase database and Cloudinary for media. For the boxer: signing up for a bout, settling the leisure licence, and reminders sent by a WhatsApp bot. For the organisers: an admin space where bouts are paired by discipline, level and weight, then the card is published on the site with its poster. For the public: the date, the venue, the countdown and the seat to book. From one edition to the next the site changes its poster and keeps its mechanics — the twentieth received a new opening animation, and the Trophy 18 video stands as its memory.',
      },
      outcome: {
        fr: "En ligne (2026) sur boxing-trophy-18.vercel.app — trois éditions portées par le même site (18, 19, 20), deux disciplines, sept rubriques. Affluence publiée après la soirée, jamais avant.",
        en: 'Live (2026) at boxing-trophy-18.vercel.app — three editions carried by the same site (18, 19, 20), two disciplines, seven sections. Attendance published after the night, never before.',
      },
      // Craft facts — counted on the live site and in the repository history.
      metrics: [
        { value: '3', label: { fr: 'éditions, un seul site', en: 'editions, one site' } },
        { value: '2', label: { fr: 'disciplines', en: 'disciplines' } },
        { value: '7', label: { fr: 'rubriques', en: 'sections' } },
      ],
    },
  },

  // ── RESTAURATION & F&B ────────────────────────────────────────────────────
  {
    slug: 'beldi-fusion',
    name: 'Beldi Fusion',
    client: 'Beldi Fusion Toulouse',
    tagline: {
      fr: 'Le Maroc au cœur de Toulouse',
      en: 'Morocco in the heart of Toulouse',
    },
    description: {
      fr: "Site restaurant immersif pour une enseigne de cuisine marocaine fusion — branding sombre et chaleureux, identité forte.",
      en: 'An immersive restaurant site for a Moroccan fusion kitchen — warm, dark branding and a strong identity.',
    },
    category: 'Restauration & F&B',
    tags: ['Restaurant', 'SEO Local', 'Branding', 'Toulouse'],
    liveUrl: 'https://beldi-fusion7.vercel.app/',
    color: '#1B1744',
    year: 2025,
    isFeatured: true,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'SEO Local'],
    caseStudy: {
      problem: {
        fr: "Enseigne sans présence digitale cohérente — pas de référencement local, aucun lien Uber Eats/Deliveroo centralisé.",
        en: 'A venue with no coherent digital presence — no local SEO, no centralised Uber Eats/Deliveroo links.',
      },
      solution: {
        fr: 'Site immersif dark-luxury avec identité visuelle forte, SEO local optimisé, intégration plateformes de livraison et Google Maps.',
        en: 'An immersive dark-luxury site with a strong visual identity, optimised local SEO, delivery-platform integration and Google Maps.',
      },
      outcome: {
        fr: 'Classement page 1 Google sur « restaurant marocain Toulouse ». Commandes en livraison +45%.',
        en: 'Page-one Google ranking for “Moroccan restaurant Toulouse”. Delivery orders up +45%.',
      },
    },
  },
  {
    slug: 'the-911',
    name: 'THE 911',
    client: 'THE 911 — Guilty Sandwich',
    tagline: {
      fr: 'Guilty Sandwiches. Assumés.',
      en: 'Guilty sandwiches. Owned.',
    },
    description: {
      fr: "Identité web sombre et percutante pour une enseigne de Guilty Sandwiches halal — dark design, attitude forte.",
      en: 'A dark, punchy web identity for a halal “guilty sandwich” brand — full-dark design, bold attitude.',
    },
    category: 'Restauration & F&B',
    tags: ['Restaurant', 'Dark Design', 'Halal', 'Toulouse'],
    liveUrl: 'https://the-911.vercel.app',
    color: '#0b0b0b',
    year: 2025,
    isFeatured: true, // team 2026-07-15: "911 pèse aussi" — front-page weight
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    caseStudy: {
      problem: {
        fr: "Enseigne avec une forte identité physique mais aucune présence web fidèle à son univers.",
        en: 'A venue with a strong physical identity but no web presence true to its world.',
      },
      solution: {
        fr: 'Site full-dark avec typographie bold, animations percutantes et menu digital relié aux liens de livraison.',
        en: 'A full-dark site with bold type, punchy animations and a digital menu wired to delivery links.',
      },
      outcome: {
        fr: 'Score Lighthouse SEO 98. Chargement < 1,8 s. Une identité en ligne reconnue par les habitués.',
        en: 'Lighthouse SEO score 98. Load time < 1.8s. An online identity its regulars recognise.',
      },
    },
  },
  {
    slug: 'mon-boum',
    name: 'Mon Boum',
    client: 'Mon Boum Toulouse',
    tagline: {
      fr: 'Fast-food halal. 10 adresses. Depuis 2004.',
      en: 'Halal fast-food. 10 addresses. Since 2004.',
    },
    description: {
      fr: "Vitrine digitale pour une chaîne de fast-food halal historique — 10 restaurants, 20 ans de présence sur la métropole toulousaine.",
      en: 'A digital showcase for a long-standing halal fast-food chain — 10 restaurants, 20 years across greater Toulouse.',
    },
    category: 'Restauration & F&B',
    tags: ['Restaurant', 'Multi-établissements', 'Halal', 'Toulouse', 'Chaîne'],
    liveUrl: 'https://monboumv3.vercel.app/',
    color: '#111111',
    year: 2025,
    isFeatured: true,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Astro 5', 'TypeScript', 'Tailwind CSS', 'SEO multi-sites'],
    caseStudy: {
      problem: {
        fr: "Site vieillissant ne reflétant pas l'ampleur de la chaîne — 10 restaurants sans pages dédiées, SEO inexistant.",
        en: "An ageing site that failed to reflect the chain's scale — 10 restaurants with no dedicated pages, no SEO.",
      },
      solution: {
        fr: 'Architecture Astro optimisée pour le SEO : une page par restaurant, géolocalisation, menu visuel et liens de livraison intégrés.',
        en: 'An SEO-optimised Astro architecture: a page per restaurant, geolocation, a visual menu and built-in delivery links.',
      },
      outcome: {
        fr: 'Présence Google Maps renforcée pour 10 établissements. Lighthouse 97. Trafic organique +220%.',
        en: 'Stronger Google Maps presence for 10 locations. Lighthouse 97. Organic traffic up +220%.',
      },
    },
  },
  {
    slug: 'chicken-bens',
    name: "Chicken Ben's",
    client: "Chicken Ben's",
    tagline: {
      fr: "Le poulet frit qui s'assume.",
      en: 'Fried chicken that owns it.',
    },
    description: {
      fr: "Site vitrine au branding rouge signature pour le spécialiste du poulet frit frais et halal à Colomiers.",
      en: 'A showcase site with signature red branding for the fresh, halal fried-chicken specialist in Colomiers.',
    },
    category: 'Restauration & F&B',
    tags: ['Restaurant', 'Branding', 'Colomiers', 'Halal'],
    liveUrl: 'https://chikenbens.vercel.app',
    color: '#E63328',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Astro 5', 'TypeScript', 'Tailwind CSS', 'SEO Local'],
    caseStudy: {
      problem: {
        fr: "Enseigne avec un logo fort mais sans site — des clients perdus face à la concurrence sur Google.",
        en: 'A venue with a strong logo but no site — losing customers to competitors on Google.',
      },
      solution: {
        fr: 'Site mobile-first avec identité rouge-blanc percutante, menu visuel, géolocalisation et intégration Uber Eats.',
        en: 'A mobile-first site with a punchy red-and-white identity, a visual menu, geolocation and Uber Eats integration.',
      },
      outcome: {
        fr: 'Première page Google sur « poulet frit Colomiers ». LCP < 2 s sur mobile.',
        en: 'First page on Google for “fried chicken Colomiers”. LCP < 2s on mobile.',
      },
    },
  },
  {
    slug: 'marche-de-mo',
    name: "Marché de Mo'",
    client: "Marché de Mo'",
    tagline: {
      fr: "Le plus grand supermarché ethnique d'Occitanie.",
      en: "Occitanie's largest ethnic supermarket.",
    },
    description: {
      fr: "Vitrine digitale pour une enseigne emblématique — boucherie halal sur carcasse, épices du monde, fruits exotiques. Ouvert 7j/7.",
      en: 'A digital showcase for an iconic store — halal carcass butchery, spices from around the world, exotic fruit. Open 7 days a week.',
    },
    category: 'Restauration & F&B',
    tags: ['Commerce', 'Ethnique', 'Halal', 'Toulouse', 'Occitanie'],
    // marchedemov2.vercel.app stopped responding (verified dead 2026-07-29,
    // TLS ok then timeout) — restore the URL once the deployment is revived.
    liveUrl: '#',
    color: '#1C6B35',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Astro 4', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Enseigne connue localement mais quasi invisible en ligne — aucun site, avis Google insuffisants.",
        en: 'Locally known but almost invisible online — no site, too few Google reviews.',
      },
      solution: {
        fr: "Vitrine Astro rapide avec présentation des rayons, horaires, carte et appel à l'action Google Reviews.",
        en: 'A fast Astro showcase presenting the aisles, opening hours, a map and a Google Reviews call to action.',
      },
      outcome: {
        fr: 'Classement page 1 sur « marché ethnique Toulouse ». Avis Google ×3 en 2 mois.',
        en: 'Page-one ranking for “ethnic market Toulouse”. Google reviews ×3 in two months.',
      },
    },
  },
  {
    slug: 'nyc-cookies',
    name: 'NYC Cookies Casablanca',
    client: 'NYC Cookies Casablanca',
    tagline: {
      fr: 'Le goût du bonheur, à Casa.',
      en: 'The taste of happiness. Casablanca edition.',
    },
    description: {
      fr: "Expérience digitale pour une boutique artisanale de cookies new-yorkais à Casablanca — dark & luxe, international.",
      en: 'A digital experience for an artisan New-York-style cookie shop in Casablanca — dark, luxe, international.',
    },
    category: 'Restauration & F&B',
    tags: ['F&B', 'International', 'Casablanca', 'Maroc', 'Artisanal'],
    liveUrl: 'https://nyc-cookies-casablanca.vercel.app',
    color: '#0a0a0a',
    year: 2024,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Nouvelle boutique sans présence web sur un marché compétitif à Casablanca.",
        en: 'A new shop with no web presence in a competitive Casablanca market.',
      },
      solution: {
        fr: 'Site dark-luxury photography-first, commande WhatsApp intégrée et stratégie Instagram reliée.',
        en: 'A dark-luxury, photography-first site with built-in WhatsApp ordering and a linked Instagram strategy.',
      },
      outcome: {
        fr: 'Lancement réussi — 500+ visites organiques le premier mois. Commandes via le site dès J+7.',
        en: 'A successful launch — 500+ organic visits in month one. Orders through the site from day 7.',
      },
    },
  },

  // ── SERVICES AUTOMOBILES ──────────────────────────────────────────────────
  {
    slug: 'car-repair',
    name: 'Car Repair',
    client: 'Car Repair Toulouse',
    tagline: {
      fr: 'Votre garage multimarque à Toulouse.',
      en: 'Your multi-brand garage in Toulouse.',
    },
    description: {
      fr: "Site vitrine SEO-first pour un garage automobile multimarque à Toulouse — mécanique, carrosserie, peinture, pneumatique.",
      en: 'An SEO-first showcase site for a multi-brand garage in Toulouse — mechanics, bodywork, paint and tyres.',
    },
    category: 'Services Automobiles',
    tags: ['Garage', 'SEO Local', 'Toulouse', 'Services'],
    liveUrl: '#', // ⚠️ car-repair-france.fr is NOT the EAM build (Eddy 2026-07-14) — set the real URL when provided
    color: '#0b0b0b',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Schema.org'],
    caseStudy: {
      problem: {
        fr: "Garage sans site — invisible sur Google face aux grandes chaînes (Norauto, Midas).",
        en: 'A garage with no site — invisible on Google against the big chains (Norauto, Midas).',
      },
      solution: {
        fr: 'Site SEO-first avec données structurées LocalBusiness, pages services dédiées et formulaire de devis.',
        en: 'An SEO-first site with LocalBusiness structured data, dedicated service pages and a quote form.',
      },
      outcome: {
        fr: 'Page 1 Google sur 8 requêtes clés. Lighthouse 96. Appels entrants estimés +60%.',
        en: 'Page one on Google for 8 key queries. Lighthouse 96. Inbound calls up an estimated +60%.',
      },
    },
  },
  {
    slug: 'pieces-auto-colomiers',
    name: 'Pièces Auto Colomiers',
    client: 'Pièces Auto Colomiers',
    tagline: {
      fr: 'Toutes marques. Devis en 24h.',
      en: 'All brands. Quotes within 24h.',
    },
    description: {
      fr: "Site vitrine pour un vendeur de pièces auto neuves multimarques — retrait magasin, expédition Mondial Relay.",
      en: 'A showcase site for a multi-brand new auto-parts seller — in-store pickup, Mondial Relay shipping.',
    },
    category: 'Services Automobiles',
    tags: ['Commerce', 'Automobile', 'Colomiers', 'Pièces'],
    liveUrl: 'https://piece-auto-colomiers.vercel.app',
    color: '#0F2C5A',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Astro 5', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Vendeur connu localement, sans vitrine digitale pour capter les recherches Google.",
        en: 'A locally known seller with no digital storefront to capture Google searches.',
      },
      solution: {
        fr: 'Site Astro ultra-rapide avec catalogue par marque, formulaire de devis et intégration Mondial Relay.',
        en: 'An ultra-fast Astro site with a brand catalogue, a quote form and Mondial Relay integration.',
      },
      outcome: {
        fr: 'Core Web Vitals au vert sur tous les indicateurs. TTFB < 80 ms.',
        en: 'Core Web Vitals green across the board. TTFB < 80ms.',
      },
    },
  },
  {
    slug: 'drive-pneu',
    name: 'Drive Pneu',
    client: 'Drive Pneu',
    tagline: {
      fr: 'Spécialiste pneumatiques à Plaisance-du-Touch.',
      en: 'Tyre specialist in Plaisance-du-Touch.',
    },
    description: {
      fr: "Site vitrine pour un garage spécialisé en pneumatiques — prise de rendez-vous et devis en ligne.",
      en: 'A showcase site for a tyre-focused garage — online booking and quotes.',
    },
    category: 'Services Automobiles',
    tags: ['Garage', 'Pneumatiques', 'Plaisance-du-Touch'],
    liveUrl: 'https://drive-beta-hazel.vercel.app/',
    color: '#1A1A2E',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Garage sans présence en ligne — perdu face aux concurrents référencés.",
        en: 'A garage with no online presence — lost against ranked competitors.',
      },
      solution: {
        fr: 'Site vitrine avec formulaire de devis pneumatiques et données structurées Google.',
        en: 'A showcase site with a tyre quote form and Google structured data.',
      },
      outcome: {
        fr: 'Référencement local activé. Premiers contacts organiques en moins de 30 jours.',
        en: 'Local SEO switched on. First organic enquiries in under 30 days.',
      },
    },
  },

  // ── COMMERCE & SERVICES ────────────────────────────────────────────────────
  {
    slug: 'la-brigade-mobile',
    name: 'La Brigade Mobile',
    client: 'La Brigade Mobile',
    tagline: {
      fr: 'Réparation express. Reconditionné certifié.',
      en: 'Express repair. Certified refurbished.',
    },
    description: {
      fr: "Refonte complète d'une plateforme de réparation smartphones et de vente de reconditionné à Toulouse — v1 → v2, architecture repensée.",
      en: 'A full rebuild of a smartphone-repair and refurbished-device platform in Toulouse — v1 → v2, re-architected.',
    },
    category: 'Commerce & Services',
    tags: ['Tech', 'Réparation', 'Refonte', 'E-commerce', 'Toulouse'],
    liveUrl: 'https://brigade-mobile-4-if25.vercel.app/',
    color: '#1A3A5C',
    year: 2025,
    isFeatured: true,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    caseStudy: {
      problem: {
        fr: "Site v1 statique, sans catalogue dynamique ni système de devis — pertes de clients sur mobile.",
        en: 'A static v1 with no dynamic catalogue or quote system — losing customers on mobile.',
      },
      solution: {
        fr: 'Refonte complète : catalogue filtrable par appareil/marque, devis en ligne, espace admin et SEO local renforcé.',
        en: 'A full rebuild: catalogue filterable by device/brand, online quotes, an admin space and stronger local SEO.',
      },
      outcome: {
        fr: '+180% de trafic organique en 3 mois. LCP < 2 s. +120 demandes de devis par mois.',
        en: '+180% organic traffic in 3 months. LCP < 2s. +120 quote requests per month.',
      },
    },
  },
  {
    slug: 'c-chez-toit',
    name: 'C Chez Toît',
    client: 'C Chez Toît',
    tagline: {
      fr: 'Votre toit, propre et protégé.',
      en: 'Your roof, clean and protected.',
    },
    description: {
      fr: "Site vitrine pour des experts en nettoyage de toiture, démoussage et réparation de façade en Haute-Garonne — devis gratuit sous 24h.",
      en: 'A showcase site for roof-cleaning, de-mossing and façade-repair experts in Haute-Garonne — free quote within 24h.',
    },
    category: 'Commerce & Services',
    tags: ['Services', 'BTP', 'Toulouse', 'Devis', 'Toiture'],
    liveUrl: 'https://c-chez-toi-2.vercel.app/',
    color: '#EA559D',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CMS'],
    caseStudy: {
      problem: {
        fr: "Artisan sans site, acquisition 100% bouche-à-oreille — croissance bloquée.",
        en: 'A tradesman with no site, growth capped by word-of-mouth alone.',
      },
      solution: {
        fr: 'Site vitrine avec pages services dédiées, galerie avant/après et formulaire de devis sous 24h.',
        en: 'A showcase site with dedicated service pages, a before/after gallery and a 24h quote form.',
      },
      outcome: {
        fr: 'Premier lead organique en moins de 2 semaines. Couverture Google sur 15 communes.',
        en: 'First organic lead in under two weeks. Google coverage across 15 towns.',
      },
    },
  },
  {
    slug: 'decoshop-vitrine',
    name: 'DecoShop',
    client: 'DecoShop Toulouse',
    tagline: {
      fr: 'Mobilier design & home staging immobilier.',
      en: 'Design furniture & property home staging.',
    },
    description: {
      fr: "Vitrine digitale pour un spécialiste du mobilier design, lits coffres, canapés et home staging immobilier à Toulouse.",
      en: 'A digital showcase for a specialist in design furniture, storage beds, sofas and property home staging in Toulouse.',
    },
    category: 'Commerce & Services',
    tags: ['Mobilier', 'Immobilier', 'Home Staging', 'Toulouse'],
    liveUrl: 'https://deco-vitrine.vercel.app/',
    color: '#2C3E50',
    year: 2024,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    caseStudy: {
      problem: {
        fr: "Showroom physique excellent mais aucune présence web — les clients ne trouvent pas le magasin en ligne.",
        en: "An excellent physical showroom but no web presence — customers can't find the store online.",
      },
      solution: {
        fr: 'Site vitrine avec galerie produits, pages home staging LMNP et SEO local ciblé investisseurs.',
        en: 'A showcase site with a product gallery, LMNP home-staging pages and local SEO aimed at investors.',
      },
      outcome: {
        fr: 'Apparition sur « home staging Toulouse ». Trafic qualifié d\'investisseurs LMNP.',
        en: 'Surfacing for “home staging Toulouse”. Qualified traffic from LMNP investors.',
      },
    },
  },

  // ── CORPORATE & FORMATION ──────────────────────────────────────────────────
  {
    slug: 'f2m-consulting',
    name: 'F2M Consulting',
    client: 'F2M Consulting',
    tagline: {
      fr: 'Formation DGESP & sécurité privée. Organisme Qualiopi.',
      en: 'Private-security training (DGESP). Qualiopi-certified.',
    },
    description: {
      fr: "Site institutionnel pour un organisme certifié Qualiopi — formation DGESP RNCP 36654, VAE, financement CPF à Toulouse.",
      en: 'An institutional site for a Qualiopi-certified body — DGESP training (RNCP 36654), VAE and CPF funding in Toulouse.',
    },
    category: 'Corporate & Formation',
    tags: ['Corporate', 'Formation', 'Qualiopi', 'RNCP', 'Toulouse'],
    liveUrl: '#', // ⚠️ f2mconsulting.fr is NOT the EAM build (Eddy 2026-07-14) — set the real URL when provided
    color: '#1a237e',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Schema.org', 'SEO'],
    caseStudy: {
      problem: {
        fr: "Organisme certifié Qualiopi sans présence web professionnelle — crédibilité insuffisante face aux candidats CPF.",
        en: 'A Qualiopi-certified body with no professional web presence — insufficient credibility with CPF candidates.',
      },
      solution: {
        fr: "Site institutionnel avec données structurées EducationalOrganization, pages formation dédiées, accès e-learning Dokeos et SEO ciblé DGESP.",
        en: 'An institutional site with EducationalOrganization structured data, dedicated course pages, Dokeos e-learning access and DGESP-targeted SEO.',
      },
      outcome: {
        fr: 'Page 1 Google sur « formation DGESP Toulouse ». Lighthouse SEO 100. Inscriptions +35%.',
        en: 'Page one on Google for “DGESP training Toulouse”. Lighthouse SEO 100. Enrolments up +35%.',
      },
    },
  },
  {
    slug: 'jcboyang-conseil',
    name: 'JCBoyang Conseil',
    client: 'JCBoyang Conseil',
    tagline: {
      fr: 'La méthode Vendeur Attitude™, portée en ligne.',
      en: 'The Vendeur Attitude™ method, carried online.',
    },
    description: {
      fr: "Site complet pour le cabinet de Jean-Christophe Boyang-Tsang — méthode Vendeur Attitude™ à trois niveaux de certification, séminaires Mindset, témoignages et prise de rendez-vous en ligne.",
      en: "A full site for Jean-Christophe Boyang-Tsang's firm — the three-level Vendeur Attitude™ method, Mindset seminars, testimonials and online booking.",
    },
    category: 'Corporate & Formation',
    tags: ['Corporate', 'Conseil', 'Stratégie'],
    liveUrl: 'https://www.jcbo-conseil.com/',
    visitHidden:
      '2026-11-08 — jcbo-conseil.com answers a WordPress placeholder since 2026-11-06 (the site was switched to a non-payment notice on 2026-10-29); Eddy: keep the case, no external button',
    color: '#1C2B3A',
    year: 2024,
    isFeatured: true, // team 2026-07-15: JCBO = "notre site qui pèse le plus" — leads the rail

    isInternal: false,
    techStack: ['Node.js', 'Express', 'HTML/CSS'],
    caseStudy: {
      problem: {
        fr: "Cabinet sans présence web — acquisition uniquement via réseau.",
        en: 'A firm with no web presence — client acquisition via network only.',
      },
      solution: {
        fr: "Le cabinet mis au niveau de sa méthode : les trois niveaux de certification Vendeur Attitude™ exposés clairement, séminaires Mindset, témoignages et prise de rendez-vous en ligne.",
        en: 'The firm brought up to the level of its method: the three Vendeur Attitude™ certification levels laid out clearly, Mindset seminars, testimonials and online booking.',
      },
      outcome: {
        fr: "« Les demandes arrivent par le site » — les mots signés de son fondateur, M. Boyang.",
        en: '“Enquiries now come through the site” — the signed words of its founder, M. Boyang.',
      },
    },
  },

  // ── CULTURE & ASSOCIATIF ───────────────────────────────────────────────────
  {
    slug: 'un-rire-pour-un-enfant',
    name: 'Un Rire Pour un Enfant',
    client: 'Association Un Rire Pour un Enfant',
    tagline: {
      fr: 'Un sourire qui change une vie.',
      en: 'A smile that changes a life.',
    },
    description: {
      fr: "Application web PWA pour une association solidaire dédiée aux enfants et étudiants — adhésions, dons, actualités.",
      en: 'A PWA web app for a charity supporting children and students — memberships, donations, news.',
    },
    category: 'Culture & Associatif',
    tags: ['Association', 'Social', 'PWA', 'Éducation', 'Toulouse'],
    liveUrl: 'https://un-rire-un-enfant.vercel.app/',
    color: '#8CB369',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['React', 'Lovable', 'Tailwind CSS', 'PWA'],
    caseStudy: {
      problem: {
        fr: "Association active sans outil digital — gestion manuelle des adhésions et communications dispersées.",
        en: 'An active charity with no digital tool — manual membership handling and scattered communications.',
      },
      solution: {
        fr: 'Application web PWA installable avec espace adhérents, actualités et module de contact.',
        en: 'An installable PWA web app with a members area, news and a contact module.',
      },
      outcome: {
        fr: 'Outil adopté dès le lancement. Gestion digitalisée de 80+ adhérents.',
        en: 'Adopted from launch. Digitised management of 80+ members.',
      },
    },
  },
  {
    slug: 'temps-dance',
    name: 'Temps Dance',
    client: 'Temps Dance',
    tagline: {
      fr: 'École de danse à Tournefeuille — Modern Jazz, Hip-Hop, Classique.',
      en: 'Dance school in Tournefeuille — Modern Jazz, Hip-Hop, Ballet.',
    },
    description: {
      fr: "Site vitrine pour une école de danse multi-disciplines à Tournefeuille — cours, planning, tarifs, livre d'or.",
      en: 'A showcase site for a multi-discipline dance school in Tournefeuille — classes, schedule, pricing, guestbook.',
    },
    category: 'Culture & Associatif',
    tags: ['Danse', 'Culture', 'École', 'Tournefeuille'],
    liveUrl: 'https://dance-puce.vercel.app/',
    color: '#8B1A4A',
    year: 2024,
    isFeatured: true,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "École de danse reconnue localement mais sans site moderne pour attirer de nouvelles inscriptions.",
        en: 'A locally respected dance school with no modern site to attract new sign-ups.',
      },
      solution: {
        fr: "Site vitrine avec planning hebdomadaire interactif, galerie photos, tarifs et formulaire d'inscription.",
        en: 'A showcase site with an interactive weekly schedule, photo gallery, pricing and a sign-up form.',
      },
      outcome: {
        fr: "Doublement des demandes d'inscription en ligne à la rentrée suivante.",
        en: 'Online sign-up requests doubled the following season.',
      },
    },
  },

  // ── TECH & SAAS ────────────────────────────────────────────────────────────
  {
    slug: 'kermhosting',
    name: 'KermHosting',
    client: 'KermHosting',
    tagline: {
      fr: "Hébergement Node.js en FCFA. Pensé pour l'Afrique.",
      en: 'Node.js hosting in FCFA. Built for Africa.',
    },
    description: {
      fr: "Plateforme SaaS d'hébergement Node.js haute performance pour l'Afrique — paiement en FCFA par mobile money, PayPal et Minipay. 1 000+ utilisateurs.",
      en: 'A high-performance Node.js SaaS hosting platform for Africa — FCFA mobile-money, PayPal and Minipay payments. 1,000+ users served.',
    },
    category: 'Tech & SaaS',
    tags: ['SaaS', 'Hébergement', 'Afrique', 'International', 'Fintech'],
    liveUrl: 'https://kermhosting.site/',
    visitHidden:
      '2026-11-08 — Eddy: keep the card, no external buttons (www.kermhosting.site answers Cloudflare 526; the apex answers 200)',
    color: '#7C3AED',
    year: 2025,
    isFeatured: true,
    isInternal: false,
    techStack: ['React', 'Node.js', 'Pterodactyl', 'Tailwind CSS', 'Mobile Money'],
    caseStudy: {
      problem: {
        fr: "Aucune solution d'hébergement accessible en Afrique francophone — barrières de paiement, latence, tarifs prohibitifs.",
        en: 'No accessible hosting solution in francophone Africa — payment barriers, latency, prohibitive pricing.',
      },
      solution: {
        fr: 'Plateforme SaaS complète avec Pterodactyl, intégration Mobile Money FCFA, PayPal et Minipay, interface mobile-first.',
        en: 'A complete SaaS platform with Pterodactyl, Mobile Money (FCFA), PayPal and Minipay, mobile-first.',
      },
      outcome: {
        fr: "1 000+ utilisateurs. 500+ serveurs actifs. 99,9% uptime. Cameroun, Côte d'Ivoire, Sénégal.",
        en: "1,000+ users. 500+ active servers. 99.9% uptime. Cameroon, Côte d'Ivoire, Senegal.",
      },
      // Self-reported platform figures (EAM's own SaaS) — flip outcomeVerified once confirmed.
      metrics: [
        { value: '1 000+', label: { fr: 'utilisateurs', en: 'users' } },
        { value: '500+', label: { fr: 'serveurs actifs', en: 'active servers' } },
        { value: '99,9%', label: { fr: 'de disponibilité', en: 'uptime' } },
      ],
    },
  },

  // ── AGENCE CRÉATIVE ────────────────────────────────────────────────────────
  {
    slug: 'id-skillz',
    name: 'ID SKILLZ',
    client: 'ID SKILLZ',
    tagline: {
      fr: 'Agence créative — Web, Design, Vidéo, 3D.',
      en: 'Creative agency — Web, Design, Video, 3D.',
    },
    description: {
      fr: "Site vitrine pour une agence créative — sites sur-mesure, identité visuelle, vidéo de marque et modélisation 3D.",
      en: 'A showcase site for a creative agency — bespoke sites, visual identity, brand video and 3D modelling.',
    },
    category: 'Agence Créative',
    tags: ['Agence', 'Créatif', 'Paris', 'Toulouse', '3D', 'Vidéo'],
    liveUrl: 'https://id-skillz.vercel.app',
    color: '#B8A98C',
    year: 2025,
    isFeatured: false,
    isInternal: false,
    underMicrodidact: true,
    techStack: ['Astro 6', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Agence créative sans portfolio digital à la hauteur de ses réalisations.",
        en: 'A creative agency with no digital portfolio worthy of its work.',
      },
      solution: {
        fr: "Site vitrine Astro avec animations fluides, galerie de projets et présentation de l'offre créative 360°.",
        en: 'An Astro showcase with fluid animations, a project gallery and a 360° creative-offer presentation.',
      },
      outcome: {
        fr: 'Site livré avec un score Lighthouse 98. Un outil de prospection pour l\'équipe commerciale.',
        en: 'Delivered with a Lighthouse score of 98. A prospecting tool for the sales team.',
      },
    },
  },

  // ── OUTILS INTERNES (NDA — affichage confidentiel) ─────────────────────────
  {
    slug: 'decoshop-ecosystem',
    name: 'DecoShop — Écosystème Digital',
    client: 'DecoShop (NDA)',
    tagline: {
      fr: '3 outils internes. 1 transformation digitale.',
      en: '3 internal tools. 1 digital transformation.',
    },
    description: {
      fr: "Transformation digitale complète : application livreur PWA, dashboard admin centralisé et gestion d'inventaire temps réel — 3 outils interconnectés.",
      en: 'A complete digital transformation: a PWA driver app, a centralised admin dashboard and real-time inventory — 3 interconnected tools.',
    },
    category: 'Outil Interne',
    tags: ['Dashboard', 'Logistique', 'PWA', 'Admin', 'Fullstack', 'NDA'],
    liveUrl: '#',
    color: '#2C3E50',
    year: 2024,
    isFeatured: false,
    isInternal: true,
    techStack: ['Next.js 15', 'Supabase', 'PostgreSQL', 'TypeScript', 'PWA'],
    caseStudy: {
      problem: {
        fr: "DecoShop gérait livraisons, stock et commandes via Excel et messagerie — erreurs fréquentes, aucune visibilité temps réel.",
        en: 'DecoShop ran deliveries, stock and orders through Excel and chat — frequent errors, no real-time visibility.',
      },
      solution: {
        fr: 'Trois applications interconnectées : (1) app chauffeur-livreur PWA avec GPS et statuts temps réel, (2) dashboard admin centralisé, (3) module inventaire avec alertes de stock automatiques.',
        en: 'Three interconnected apps: (1) a PWA driver app with GPS and live statuses, (2) a centralised admin dashboard, (3) an inventory module with automatic stock alerts.',
      },
      outcome: {
        fr: "Erreurs de livraison -70%. Temps de traitement d'une commande divisé par 3. Adoption complète en moins de 2 semaines.",
        en: 'Delivery errors -70%. Order-handling time cut threefold. Full adoption in under two weeks.',
      },
    },
  },
  {
    slug: 'inlet',
    name: 'Inlet',
    client: 'Agence EAM — produit maison',
    tagline: {
      fr: 'Un seul backend de formulaires pour tous vos sites.',
      en: 'One form backend for all your websites.',
    },
    description: {
      fr: "Microservice SaaS de formulaires centralisé — l'alternative auto-hébergée à Jotform, Formspree et EmailJS. Toutes les soumissions de tous les sites dans un tableau de bord unique, avec e-mails en marque blanche et anti-spam nouvelle génération.",
      en: 'A centralised form-backend SaaS — the self-hosted alternative to Jotform, Formspree and EmailJS. Every submission from every site in one dashboard, with white-label emails and next-gen spam blocking.',
    },
    category: 'Tech & SaaS',
    tags: ['SaaS', 'Formulaires', 'Anti-spam', 'Multi-tenant', 'Produit'],
    liveUrl: 'https://eam-inlet.vercel.app/',
    color: '#2563EB',
    year: 2026,
    isFeatured: false,
    isInternal: false,
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Resend / Brevo'],
    caseStudy: {
      problem: {
        fr: "Chaque site client réclamait sa propre plomberie de formulaires : SMTP à configurer, spam à filtrer, accusés de réception à styliser — multiplié par vingt sites.",
        en: 'Every client site demanded its own form plumbing: SMTP to configure, spam to filter, receipts to style — multiplied across twenty sites.',
      },
      solution: {
        fr: "Un microservice unique (V3) : panneau d'administration centralisé, e-mails dynamiques en marque blanche (logos, couleurs, polices du client), accusés stylisés FR/EN, anti-spam NLP + preuve de travail + pot de miel, logs d'échecs en direct, export CSV des leads et CORS dynamique.",
        en: 'One microservice (V3): a centralised admin panel, dynamic white-label emails (client logos, colors, fonts), styled FR/EN receipts, NLP + proof-of-work + honeypot spam defense, live failure logs, CSV lead export and dynamic CORS.',
      },
      outcome: {
        fr: "En production sur les sites du studio — le formulaire de contact d'EAM lui-même peut s'y brancher. Zéro configuration SMTP par site.",
        en: "In production across the studio's sites — EAM's own contact form can plug into it. Zero per-site SMTP setup.",
      },
      metrics: [
        { value: 'V3', label: { fr: 'moteur — logs en direct', en: 'engine — live logs' } },
        { value: 'PoW', label: { fr: 'défis cryptographiques anti-bots', en: 'cryptographic bot challenges' } },
        { value: 'CSV', label: { fr: 'export des leads en un clic', en: 'one-click lead export' } },
      ],
    },
  },
  {
    slug: 'hellophone-studio',
    name: 'HelloPhone Studio',
    client: 'HelloPhone (NDA)',
    tagline: {
      fr: "Générateur d'affiches. Une promo en 2 minutes.",
      en: 'Poster generator. A promo in 2 minutes.',
    },
    description: {
      fr: "Outil interne de génération d'affiches publicitaires paramétrables — produits, promotions et services, prêt à l'impression et aux réseaux.",
      en: 'An internal tool to generate parametric ad posters — products, promos and services, print- and social-ready.',
    },
    category: 'Outil Interne',
    tags: ['Outil Interne', 'Design Génératif', 'Print', 'Canvas API', 'NDA'],
    liveUrl: '#',
    color: '#FF5F00',
    year: 2025,
    isFeatured: false,
    isInternal: true,
    techStack: ['React', 'Canvas API', 'TypeScript', 'Tailwind CSS'],
    caseStudy: {
      problem: {
        fr: "Production d'affiches manuelle — 1 à 2 heures par affiche via Canva ou Photoshop.",
        en: 'Manual poster production — 1 to 2 hours per poster in Canva or Photoshop.',
      },
      solution: {
        fr: 'Outil web paramétrique : logo, texte, prix, couleurs, format → export PNG/PDF haute résolution en moins de 2 minutes.',
        en: 'A parametric web tool: logo, text, price, colours, format → high-res PNG/PDF export in under 2 minutes.',
      },
      outcome: {
        fr: 'Gain de 6 h/semaine sur la production marketing. 100% adopté dès le premier jour.',
        en: 'Saves 6 hours/week on marketing production. 100% adopted from day one.',
      },
    },
  },
  {
    slug: 'boutididact-kiosk',
    name: 'Boutididact — Borne de Commande',
    client: 'Boutididact (NDA)',
    tagline: {
      fr: 'Commandez seul. Payez vite. Zéro file.',
      en: 'Order yourself. Pay fast. Zero queue.',
    },
    description: {
      fr: "Application de borne de commande tactile plein écran pour point de vente — UX pensée pour l'autonomie sur tablette.",
      en: 'A full-screen touch self-order kiosk app for point of sale — UX designed for tablet autonomy.',
    },
    category: 'Outil Interne',
    tags: ['Kiosk', 'Tactile', 'UX', 'PWA', 'NDA'],
    liveUrl: '#',
    color: '#4f46e5',
    year: 2025,
    isFeatured: false,
    isInternal: true,
    techStack: ['React', 'PWA', 'TypeScript', 'Supabase'],
    caseStudy: {
      problem: {
        fr: "Caisse unique engorgée aux heures de pointe — temps d'attente élevé, clients perdus.",
        en: 'A single till jammed at peak hours — long waits, lost customers.',
      },
      solution: {
        fr: "Borne tactile PWA en mode kiosk : catalogue visuel, panier, paiement — zéro formation, zéro dépendance réseau critique.",
        en: 'A PWA touch kiosk: visual catalogue, cart, payment — zero training, no critical network dependency.',
      },
      outcome: {
        fr: "Temps d'attente -40%. Déployée sur 2 bornes physiques. Zéro incident après 3 mois.",
        en: 'Wait times -40%. Deployed on 2 physical kiosks. Zero incidents after three months.',
      },
    },
  },
]

// Wire real site screenshots (public/thumbs/<slug>.jpg) onto the projects that
// captured cleanly. Add a slug here after capturing its screenshot; broken/dead
// deployments (Vercel 404, onrender spin-up) and unreachable domains are omitted
// on purpose so those cards keep the branded gradient fallback.
// NOTE: the umbrella 'boxing-center' entry carries NO thumb on purpose — every
// capture we own belongs to ONE specific salle's site, and EAM did not build
// boxingcenter.fr itself. Mislabeling a salle shot as "the network" is a lie.
const THUMBED = new Set([
  // Boxing Center ecosystem — recaptured from the LIVE domains 2026-10-03
  // (image-complete gated, every frame eyeballed). 'boxing-center-proximite'
  // sets its own thumb (the Colomiers site) in its entry.
  'boxing-center-portet',
  'boxing-center-etats-unis',
  'boxing-center-minimes',
  'boxing-center-st-cyprien',
  'boxing-center-ramonville',
  'tmbc',
  'club-boxe-blagnac',
  'boutique-de-boxe',
  'matos-de-boxe',
  'noble-art-portesien',
  'prise-mma', // captured 2026-10-13 from the live domain (desktop + phone)
  'combat-boxe', // captured 2026-10-15 from the live domain (desktop + phone)
  'box-plus', // the live boutique hero (image-complete gated capture)
  'kermhosting',
  'la-brigade-mobile',
  'mon-boum',
  'beldi-fusion',
  'chicken-bens',
  'the-911',
  'nyc-cookies',
  'pieces-auto-colomiers',
  'id-skillz',
  'marche-de-mo',
  'decoshop-vitrine',
  'drive-pneu',
  'c-chez-toit',
  'temps-dance',
  'inlet',
  'jcboyang-conseil',
  // Brad's three media, captured 2026-10-23 from the live domains (desktop
  // + phone, image-complete gated, every frame eyeballed).
  'ufc-fr',
  'actu-boxe',
  'actu-thaii',
  'nelly-coiffure', // captured 2026-11-07 from the live domain (desktop + phone)
  // The event sites, captured 2026-11-19: Fight and Furious past its opening
  // gate (CAPTURE_CLICK='.demarrer', one phone screen — the next ones are a
  // pinned word sequence on black), Boxing Trophy without its cross-promotion
  // strip (CAPTURE_HIDE).
  'fight-and-furious',
  'boxing-trophy',
])
// Every capture is a pair — desktop + phone, shot in the same pass; the build
// runs scripts/check-captures.mjs, which fails when a twin is missing. One
// deliberate exceptions, each with its reason — none today. JCBO was one
// (2026-11-07: jcbo-conseil.com answered a default WordPress install) until
// its twin was shot on 2026-11-08 from the delivered site's own repository
// (angoularaphael/jcboyang-conseil at bae1c4c, the October state the desktop
// capture shows). Keep in step with scripts/check-captures.mjs.
const PHONE_CAPTURE_PENDING = new Set<string>([])
for (const p of projects) {
  if (!THUMBED.has(p.slug)) continue
  p.thumb = `/thumbs/${p.slug}.jpg`
  if (!PHONE_CAPTURE_PENDING.has(p.slug)) p.thumbM = `/thumbs/${p.slug}-m.jpg`
}

/** The phone twin of a desktop capture path, when one exists — gallery
 *  entries are plain paths. '/thumbs/<slug>.jpg' → '/thumbs/<slug>-m.jpg'. */
export function phoneCaptureOf(src: string): string | undefined {
  const m = /^\/thumbs\/([a-z0-9-]+)\.jpg$/.exec(src)
  if (!m) return undefined
  const slug = m[1]
  if (PHONE_CAPTURE_PENDING.has(slug)) return undefined
  return THUMBED.has(slug) || slug.startsWith('bc-sat-') ? `/thumbs/${slug}-m.jpg` : undefined
}

// ── Helpers ─────────────────────────────────────────────────────────────────
// Curated featured order — lead with the most technically baffling work (SaaS
// scale, WebGL, rebuilds) rather than declaration order, which over-indexed F&B.
// Boxing Center is represented by Portet (the flagship, with its own real
// capture) — the umbrella entry has no thumb and stays a world door on /work.
// Team ruling 2026-07-15: JCBO leads ("notre site qui pèse le plus"), The 911
// close behind — both live client properties that will backlink « fait par EAM ».
const FEATURED_RANK: Record<string, number> = {
  'jcboyang-conseil': 0,
  kermhosting: 1,
  'the-911': 2,
  'boxing-center-portet': 3,
  'boutique-de-boxe': 4,
  'boxing-center-etats-unis': 5,
  'la-brigade-mobile': 6,
  'boxing-center-ramonville': 7,
  'temps-dance': 8,
  'mon-boum': 9,
  'beldi-fusion': 10,
}
export const featuredProjects = projects
  .filter((p) => p.isFeatured && !p.isInternal)
  .sort((a, b) => (FEATURED_RANK[a.slug] ?? 99) - (FEATURED_RANK[b.slug] ?? 99))
export const publicProjects = projects.filter((p) => !p.isInternal)
export const internalProjects = projects.filter((p) => p.isInternal)
export const microdidactProjects = publicProjects.filter((p) => p.underMicrodidact)
/** Event sites — their own band on /work, between the doors and the solos. */
export const eventProjects = publicProjects.filter((p) => p.event)
/** Genuine solos — outside Microdidact, outside any world on /work, and not an event site. */
export const soloProjects = publicProjects.filter((p) => !p.underMicrodidact && !p.world && !p.event)
/** Sites actually online — a family entry counts each of its deployments. */
export const liveSiteCount = publicProjects.reduce(
  (n, p) => n + (p.liveUrl !== '#' ? (p.sites?.length ?? 1) : 0),
  0,
)
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
/** The address a visitor may be sent to — null for in-production work ('#')
 *  and for entries Eddy keeps without an external button (`visitHidden`). */
export const visitUrl = (p: Project): string | null =>
  p.liveUrl !== '#' && !p.visitHidden ? p.liveUrl : null
export const getProjectsByCategory = (category: ProjectCategory) =>
  publicProjects.filter((p) => p.category === category)
