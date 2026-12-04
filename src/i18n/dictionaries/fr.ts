import { publicProjects, microdidactProjects, liveSiteCount } from '@/lib/projects'

// Derived counts — the registry is the single source of truth; hardcoding
// these numbers desynchronized six surfaces at once when a deployment died.
const PROJECT_COUNT = publicProjects.length
const LIVE_COUNT = liveSiteCount
const MICRODIDACT_COUNT = microdidactProjects.length
const SECTOR_COUNT = new Set(publicProjects.map((p) => p.category)).size

/**
 * French dictionary — the canonical shape. `en.ts` must mirror it (enforced in
 * dictionaries/index.ts). Voice: heraldic, artisanal, confident, premium.
 */
export const fr = {
  nav: {
    home: 'Accueil',
    work: 'Réalisations',
    services: 'Services',
    studio: "L’atelier",
    contact: 'Contact',
    startProject: 'Démarrer un projet',
  },
  common: {
    skipToContent: 'Aller au contenu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    theme: 'Thème',
    viewProject: 'Voir',
    viewCase: 'Étude de cas',
    allProjects: 'Tous les projets',
    backToWork: 'Retour aux réalisations',
    confidential: 'Confidentiel',
    requestAccess: 'Détails sur demande',
    visitSite: 'Voir le site',
    nextProject: 'Projet suivant',
    year: 'Année',
    category: 'Catégorie',
    stack: 'Technologies',
    loading: 'Chargement',
  },
  hero: {
    eyebrow: "Studio d’ingénierie web · depuis 2024",
    titleLines: ['Nous forgeons', 'des marques', 'qui règnent.'],
    subtitle: `${PROJECT_COUNT} projets livrés, de Toulouse à Casablanca — par trois ingénieurs qui vous répondent eux-mêmes. La prochaine marque qui règne peut être la vôtre.`,
    ctaPrimary: 'Voir nos réalisations',
    ctaSecondary: 'Obtenir mon devis gratuit',
    riskNote: 'Devis gratuit sous 24-48 h · sans engagement',
    offerNote: 'Maintenance optionnelle · 2 mois offerts',
    scrollHint: 'Défiler',
  },
  marquee: ['Sur-mesure', 'Sécurité A+', 'SEO & GEO', 'Schema.org', 'llms.txt', 'Réponse 24-48 h'],
  featured: {
    eyebrow: 'Réalisations choisies',
    title: 'Le travail parle.',
    subtitle: `${PROJECT_COUNT} projets livrés, ${LIVE_COUNT} sites en ligne — conçus, codés et menés jusqu’au classement.`,
    cta: 'Explorer toutes les réalisations',
  },
  clients: {
    eyebrow: 'Ils nous font confiance',
    title: 'Des marques qui nous ont choisis.',
    legend: 'Chaque marque ouvre son étude de cas',
    skins: { cartes: 'Cartes', armorial: 'Armorial', frise: 'Frise' },
  },
  proofs: {
    aria: 'Preuves vérifiables',
    items: [
      { value: 'A+', label: 'sécurité', link: 'scan' },
      { value: `${PROJECT_COUNT}`, label: 'projets livrés', link: 'work' },
      { value: `${LIVE_COUNT}`, label: 'sites en ligne', link: 'work' },
      { value: '24-48 h', label: 'de réponse', link: 'contact' },
    ],
  },
  testimonials: {
    eyebrow: 'Ils en parlent',
    title: 'La parole aux clients.',
    note: 'Chaque citation est signée — et renvoie à son étude de cas.',
  },
  homeWorlds: {
    eyebrow: 'Deux mondes',
    title: 'Des mondes entiers, pas des pages.',
    enter: 'Entrer',
    doors: {
      microdidact: {
        name: 'Microdidact',
        count: `${MICRODIDACT_COUNT}`,
        line: "Seize projets forgés sous l’agence toulousaine — la traversée se fait au scroll.",
      },
      boxingCenter: {
        name: 'Boxing Center',
        count: '21',
        line: "Cinq sites de salle, deux clubs, huit sites de proximité — la boutique officielle et les outils qui font tourner le réseau.",
      },
    },
  },
  services: {
    eyebrow: 'Savoir-faire',
    title: "Ce que l’atelier forge",
    intro: 'Conception, code, référencement — livrés avec preuves : performance, données structurées, visibilité IA.',
    items: [
      {
        title: 'Sites sur-mesure',
        description: "Vitrines et sites éditoriaux taillés à la main, pensés pour la vitesse et la conversion.",
      },
      {
        title: 'Applications métier',
        description: 'Dashboards, SaaS multi-tenant, PWA et outils internes qui font tourner votre activité.',
      },
      {
        title: 'SEO & GEO',
        description: 'Visibilité travaillée sur Google et dans les réponses IA — et mesurée : nos relevés de citation sont publiés, réussites comme absences.',
      },
      {
        title: 'Identité & design',
        description: 'Logo, système visuel et direction artistique cohérents — du blason au pixel.',
      },
      {
        title: 'E-commerce & livraison',
        description: 'Boutiques, intégrations de livraison et tunnels de commande sans friction.',
      },
      {
        title: 'Refonte & performance',
        description: "On reprend l’existant et on le forge à neuf : plus rapide, plus propre, mieux classé.",
      },
    ],
  },
  about: {
    eyebrow: "L’atelier",
    title: 'Trois ingénieurs. Un standard.',
    lead: "EAM est une agence digitale créative fondée en 2024. Le nom est celui de ses trois associés : Etame, Angoula et Mbosseu.",
    body: [
      "Nous ne livrons pas des templates. Chaque ligne de code, chaque courbe, chaque balise est pensée pour servir une marque et son classement.",
      `${PROJECT_COUNT} projets livrés depuis 2024 — et vous parlez directement aux trois personnes qui les conçoivent et les codent. Pas d’intermédiaire, pas de jargon.`,
    ],
    valuesTitle: 'Nos principes',
    values: [
      { title: 'Mesurable', text: "Sécurité A+, données structurées sur chaque page, copie 100% dans le DOM — vérifiable, pas déclaratif." },
      { title: 'Précis', text: 'Le détail est notre métier : du SEO technique au kerning des titres.' },
      { title: 'Direct', text: 'Vous parlez aux trois personnes qui conçoivent et codent — personne d’autre.' },
    ],
    stats: [
      { value: `${PROJECT_COUNT}`, label: 'réalisations' },
      { value: '3', label: 'ingénieurs' },
      { value: `${SECTOR_COUNT}`, label: 'secteurs' },
      { value: '2024', label: 'fondée en' },
    ],
  },
  team: {
    eyebrow: "L’équipe",
    title: 'Les trois qui répondent.',
    intro:
      'Trois. Volontairement. Ceux qui conçoivent et codent votre projet sont les trois à qui vous parlez.',
    pending: 'Portrait à venir',
    toggle: {
      label: 'Aperçu',
      aria: 'Aperçu couleur des portraits',
      modes: { mono: 'Mono', gold: 'Or', iridescent: 'Prisme', paper: 'Papier' },
    },
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Tout savoir sur EAM',
    more: 'Toutes les questions',
    items: [
      {
        q: "Qu’est-ce que EAM ?",
        home: true,
        a: "EAM est une agence digitale créative fondée en 2024 par trois associés — Etame, Angoula et Mbosseu, dont l’agence tire son nom. EAM conçoit des sites web sur-mesure, des applications métier et des stratégies de référencement (SEO & GEO) pour des PME, des commerces et des porteurs de projets en France, au Maroc et en Afrique francophone.",
      },
      {
        q: 'Quels services propose EAM ?',
        home: true,
        a: "EAM réalise des sites vitrines et éditoriaux, des applications métier (dashboards, SaaS, PWA), du e-commerce, l’identité visuelle et le branding, ainsi que le référencement SEO et GEO.",
      },
      {
        q: 'EAM est-elle une agence web à Toulouse ?',
        home: true,
        a: "L’équipe d’EAM a ses racines dans la région toulousaine : les trois fondateurs y ont forgé seize projets sous Microdidact, et le réseau Boxing Center, client direct, est toulousain. EAM travaille à distance pour des clients en France, au Maroc, en Afrique francophone et à l’international ; l’adresse du siège n’est pas publiée.",
      },
      {
        q: "Qu’est-ce que le GEO (Generative Engine Optimization) ?",
        home: true,
        a: "Le GEO consiste à optimiser un site pour qu’il soit cité par les moteurs de réponse IA comme ChatGPT, Perplexity et les AI Overviews de Google. EAM l’intègre à chaque projet : contenu structuré, données structurées schema.org, fichier llms.txt et réponses factuelles directes.",
      },
      {
        q: 'Quelle est la différence entre le SEO et le GEO ?',
        a: "Le SEO (Search Engine Optimization) vise le classement d’un site dans les résultats des moteurs de recherche comme Google. Le GEO (Generative Engine Optimization) vise sa citation dans les réponses des moteurs IA — ChatGPT, Perplexity, AI Overviews. Les deux reposent sur le même socle : un site rapide, structuré et factuel. EAM travaille les deux sur chaque projet.",
      },
      {
        q: 'Comment un site peut-il être cité par ChatGPT ou Perplexity ?',
        a: "En rendant son contenu lisible et vérifiable par les moteurs de réponse : réponses factuelles directes, textes présents dans le HTML rendu côté serveur (lisibles sans JavaScript), données structurées schema.org, fichier llms.txt et pages rapides. C’est la méthode qu’EAM applique à chaque projet — la décision de citer restant, elle, propre à chaque moteur.",
      },
      {
        q: 'Combien coûte un site web avec EAM ?',
        home: true,
        a: "Chaque site est chiffré sur-mesure : le prix dépend du périmètre — nombre de pages, fonctionnalités, contenus à créer. Décrivez-nous votre projet : vous recevez un devis précis et gratuit sous 24 à 48 heures, sans engagement, et vous parlez directement aux ingénieurs qui le construiront. L’accompagnement SEO & GEO démarre à 300 € HT par mois.",
      },
      {
        q: 'Quels sont les délais pour obtenir un devis ?',
        home: true,
        a: "EAM répond sous 24 à 48 heures après un premier échange, avec un devis gratuit. Les délais de réalisation dépendent du périmètre de chaque projet et sont précisés dans ce devis.",
      },
      {
        q: 'EAM reprend-il des sites existants (refonte) ?',
        a: "Oui. La refonte fait partie des services d’EAM : reprise d’un site existant pour le reforger — design, base technique, performance et référencement — avec pour objectif un site plus rapide, plus propre et mieux classé.",
      },
      {
        q: 'Avec quelles technologies travaille EAM ?',
        a: 'EAM travaille principalement avec Next.js, React, Astro, TypeScript, Tailwind CSS, Supabase et PostgreSQL.',
      },
      {
        q: 'EAM travaille-t-il en français et en anglais ?',
        a: "Oui. EAM conçoit des sites bilingues ou multilingues et accompagne des clients francophones comme internationaux.",
      },
      {
        q: 'La maintenance est-elle comprise ?',
        a: "La maintenance est optionnelle, à 50 € par mois. Si vous la choisissez, les deux premiers mois sont offerts.",
      },
      {
        q: 'Comment contacter EAM ?',
        a: "Par le formulaire de la page Contact, ou sur WhatsApp. Vous recevez une réponse sous 24 à 48 heures, directement des trois ingénieurs.",
      },
    ],
  },
  brandFaq: {
    eyebrow: 'Questions fréquentes',
    title: "L’agence, en toutes lettres",
    items: [
      {
        q: 'Que signifie le nom EAM ?',
        a: "EAM est l’acronyme des noms de ses trois fondateurs : Etame, Angoula et Mbosseu.",
      },
      {
        q: "Qui sont les fondateurs d’EAM ?",
        a: "EAM a été fondée en 2024 par trois associés : Eddy Etame, Raphaël Angoula et Brad Mbosseu. Tous trois sont ingénieurs — ce sont eux qui conçoivent et codent chaque projet de l’agence.",
      },
      {
        q: 'Quel est le lien entre EAM et Microdidact ?',
        a: "Avant de fonder EAM, les trois associés ont conçu et codé seize projets au sein de Microdidact, une agence de communication toulousaine (groupe Microdidac). Ces réalisations portent le badge « Sous Microdidact » dans le portfolio. EAM est une agence indépendante — Microdidact n’en est ni la maison mère ni une filiale.",
      },
      {
        q: "Pourquoi EAM ne compte-t-elle que trois personnes ?",
        a: "Par choix. À trois, les personnes qui conçoivent et codent votre projet sont exactement celles à qui vous parlez : pas d’intermédiaire, pas de perte d’information, une responsabilité directe sur le résultat.",
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Un projet à forger ?',
    lead: "Parlez-nous de votre marque, de vos objectifs et de vos délais. Nous revenons vers vous sous 24 à 48 heures avec une première piste.",
    responseChip: 'Réponse sous 24-48 h',
    whoAnswers: 'Ceux qui vous répondent',
    form: {
      name: 'Nom',
      email: 'E-mail',
      company: 'Entreprise (optionnel)',
      message: 'Votre projet',
      submit: 'Envoyer le message',
      sending: 'Envoi…',
      success: 'Bien reçu. Nous revenons vers vous sous 24 à 48 h.',
      error: "L’envoi a échoué — réessayez dans un instant, ou écrivez-nous sur",
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'vous@exemple.com',
      messagePlaceholder: 'En quelques mots, votre projet…',
    },
  },
  work: {
    eyebrow: 'Réalisations',
    title: 'Le portfolio',
    subtitle: "Sites, applications et outils forgés pour des marques qui voulaient exister — vraiment — en ligne.",
    filterAll: 'Tout',
    countLabel: 'projets livrés',
    doorsHeading: 'Les deux mondes',
    eventsHeading: 'Événements',
    eventsTitle: 'Une date, un lieu, un site.',
    eventsNote: "Les sites que nous montons pour un rendez-vous précis — un gala, une coupe, une inauguration. Ils portent la date, le lieu, les inscriptions et les places, puis passent à l’édition suivante.",
    eventBadge: 'Événement',
    solosHeading: 'Réalisations en propre',
    microdidactBadge: 'Sous Microdidact',
    microdidactNote: "Réalisé sous Microdidact — agence de communication à Toulouse (groupe Microdidac), où l’équipe a forgé ces projets.",
    internalSectionTitle: 'Outils internes & confidentiels',
    internalNote: "Projets sous accord de confidentialité. Présentés sans visuel ni lien — détails sur demande.",
    enterWorld: 'Entrer',
  },
  /** Category filter chips — short labels sized for the chip rows. */
  filters: {
    eyebrow: 'Explorer par métier',
    all: 'Tous',
    labels: {
      'Restauration & F&B': 'Restauration',
      'Services Automobiles': 'Automobile',
      'Commerce & Services': 'Commerce & Services',
      'Corporate & Formation': 'Corporate',
      'Tech & SaaS': 'SaaS',
      'Culture & Associatif': 'Culture',
      'Agence Créative': 'Création',
      'Sport & Bien-être': 'Sport',
      'Outil Interne': 'Outil interne',
    },
  },
  caseStudy: {
    overview: 'Aperçu',
    problemLabel: 'Le défi',
    solutionLabel: 'Notre réponse',
    outcomeLabel: 'Le résultat',
    draftNote: 'Indicateurs en cours de validation client.',
    visitLabel: 'Voir le site en ligne',
    nextLabel: 'Projet suivant',
  },
  /** Conversion bands — the single ask of each surface (consumed by ConversionBand & the room CTA rows). */
  conversion: {
    button: 'Obtenir mon devis gratuit',
    secondary: "Voir l’atelier",
    roomAsk: 'Un projet comme celui-ci ?',
    case: {
      eyebrow: 'À votre tour',
      title: 'Vous imaginez déjà le vôtre ?',
      text: "Ce niveau d’exigence, appliqué à votre marque. Parlons-en.",
    },
    world: {
      eyebrow: 'Et le prochain ?',
      title: 'Votre secteur mérite le même soin.',
      text: 'Restaurants, garages, commerces, outils métier — chaque pièce de ce monde fut taillée sur-mesure. La vôtre reste à forger.',
    },
    registre: {
      eyebrow: 'La suite du registre',
      title: 'Chaque projet ici a commencé par un message.',
      text: "Le vôtre peut partir aujourd’hui — réponse sous 24 à 48 heures.",
    },
  },
  /** In-room labels for the immersive project rooms (consumed by the rooms surfaces; rundowns live in src/lib/rundowns.ts). */
  rooms: {
    projet: 'Le projet',
    travail: 'Notre travail',
    enter: 'Entrer',
    scrollHint: 'Défiler',
    visit: 'Voir le site en ligne',
    next: 'Projet suivant',
    back: 'Retour au registre',
  },
  microdidact: {
    meta: {
      title: 'Le monde Microdidact',
      description:
        "Avant le blason EAM : Microdidact, agence de communication à Toulouse, où l’équipe a forgé seize projets — restaurants, garages, commerces et outils métier.",
    },
    eyebrow: "Chapitre d’origine",
    title: 'Le monde Microdidact.',
    lead: "Avant le blason, il y a eu l’atelier. Chez Microdidact, agence de communication toulousaine, les trois artisans d’EAM ont forgé côte à côte les projets qui ont aiguisé leur métier.",
    logoAlt: 'Microdidact — agence de communication, Toulouse',
    scrollHint: 'Entrer',
    story: {
      eyebrow: 'La genèse',
      title: "Là où la main s’est faite.",
      paragraphs: [
        "Microdidact est une agence de communication installée à Toulouse. C’est entre ses murs que l’équipe d’EAM a appris à livrer : des restaurants aux garages, des commerces de quartier aux outils métier, chaque commande traitée comme une pièce unique.",
        "Ces réalisations portent la marque de cette époque — et déjà l’exigence qui définit EAM aujourd’hui : du sur-mesure, de la performance, et des sites pensés pour être trouvés.",
      ],
    },
    stats: {
      projects: 'projets forgés',
      sectors: "secteurs d’activité",
      city: "port d’attache",
      cityValue: 'Toulouse',
    },
    constellation: {
      eyebrow: 'La constellation',
      title: 'Les pièces du registre.',
      intro: 'Chaque projet mène à son étude de cas — le problème, la réponse, le résultat.',
    },
    cta: {
      title: "Le prochain chapitre s’écrit avec vous.",
      text: "L’exigence forgée chez Microdidact vit désormais sous le blason EAM. Parlez-nous de votre projet.",
      button: 'Obtenir mon devis gratuit',
    },
    back: 'Retour au registre',
  },
  bcWorld: {
    meta: {
      title: 'Le monde Boxing Center',
      description:
        "Client direct d’EAM : le réseau Boxing Center à Toulouse — cinq sites de salle, deux clubs, huit sites de proximité et la boutique officielle, chacun sur son domaine.",
    },
    eyebrow: 'Client direct · Toulouse',
    title: 'Le monde Boxing Center.',
    lead: "Un blason marine et rouge, cinq salles, une seule discipline : le combat. Pour ce réseau toulousain, EAM a forgé vingt et une pièces en ligne — un site par salle, deux clubs de boxe anglaise, huit sites de proximité, la boutique officielle et les outils qui font tourner le réseau.",
    logoAlt: 'Boxing Center — réseau de salles de sports de combat, Toulouse',
    scrollHint: "Entrer dans l’arène",
    caseCta: 'Étude de cas',
    visitCta: 'Voir le site',
    salles: {
      eyebrow: 'Chapitre I — Les cinq salles',
      title: 'Cinq salles. Cinq sites en ligne. Zéro duplication.',
      intro:
        "Un site par salle, jamais cloné — chacun sur son propre nom de domaine. Chaque salle du réseau porte son nom de quartier et impose sa matière, son métal, sa typographie — sous le même blason marine et rouge.",
      label: 'Salle',
      items: [
        {
          name: 'Portet',
          place: 'Portet-sur-Garonne',
          line: "« Ici, le sport devient une passion. La passion devient un mode de vie. » — la salle phare : 600 m² dédiés aux sports de combat, un ring et une cage MMA. Le nom du club se forme en particules à l’ouverture.",
        },
        {
          name: 'États-Unis',
          place: 'Toulouse — avenue des États-Unis',
          line: "La plus grande salle de sports de combat de France — 1 200 m², trois espaces de 400 m², deux rings et une cage. MMA, grappling, boxe et préparation physique sous un seul toit.",
        },
        {
          name: 'Minimes',
          place: 'Toulouse — Barrière de Paris',
          line: "« Le premier cours suffit à comprendre pourquoi on revient. » — boxe anglaise, éducative, Boxing Lady et pieds-poings ; la vidéo de la salle passe à travers le lettrage du club.",
        },
        {
          name: 'St-Cyprien',
          place: 'Toulouse — Saint-Cyprien, rive gauche',
          line: "Débutants, loisir, compétition — boxe anglaise, K1, Muay Thaï et cross-training, à 4 minutes du métro A.",
        },
        {
          name: 'Ramonville',
          place: 'Ramonville-Saint-Agne',
          line: "L’octogone tourne : huit côtés, huit disciplines — 300 m² d’entraînement dehors et à l’abri, un octogone de 7 mètres, au terminus du métro B.",
        },
      ],
    },
    clubs: {
      eyebrow: 'Chapitre II — Deux clubs de boxe anglaise',
      title: 'Deux clubs. Deux identités.',
      intro:
        "Autour du réseau, deux clubs de boxe anglaise ont leur propre site : le TMBC aux Minimes, affilié FFBoxe, et le Club de Boxe Blagnac, membre du réseau Boxing Center.",
      label: 'Club',
      items: [
        {
          name: 'TMBC',
          place: 'Toulouse — Les Minimes',
          line: "Toulouse Minimes Boxing Club, depuis 2017 — boxe anglaise loisir et compétition, école de boxe dès 3 ans. Le blason du club, traité comme une affiche de gala.",
        },
        {
          name: 'Blagnac',
          place: 'Blagnac — 31700',
          line: "Six cours, six jours sur sept, de l’éveil dès 3 ans au groupe compétition — un site éditorial de 23 pages, lisible aussi par les moteurs de réponse.",
        },
      ],
    },
    proximite: {
      eyebrow: 'Chapitre III — Les huit sites de proximité',
      title: 'Huit villes. Huit sites. Zéro copie.',
      intro:
        "Un site par commune autour de Toulouse, pour l’habitant qui cherche un club de boxe près de chez lui. Même mécanique, mais un texte, une couleur et un mouvement propres à chaque ville — 137 pages au total.",
      // Each line is the town site's own H1, quoted as published.
      items: [
        { name: 'Colomiers', line: 'Boxing Center accueille les Columérins à Toulouse Minimes et à Portet.' },
        { name: 'Muret', line: 'Ton club de boxe proche de Muret.' },
        { name: 'Cugnaux', line: 'Des cours de boxe accessibles depuis Cugnaux.' },
        { name: 'Tournefeuille', line: 'Ton club de MMA et de boxe thaï près de Tournefeuille.' },
        { name: 'Labège', line: 'Sports de combat à proximité de Labège.' },
        { name: 'L’Union', line: 'La plus grande salle de sports de combat, proche de L’Union.' },
        { name: 'Castelginest', line: 'Boxe, MMA et sports de combat accessibles depuis Castelginest.' },
        { name: 'Blagnac', line: 'Club de boxe à Blagnac. Boxing Center proche de Blagnac · le club est à Toulouse Minimes.' },
      ],
    },
    boutique: {
      eyebrow: 'Chapitre IV — La boutique officielle',
      name: 'Box Plus',
      tag: 'Boutique officielle Boxing Center · Toulouse',
      line: "La boutique en ligne du réseau — abonnements, séances d’essai, coachings et matériel. Paiement Stripe, passerelle PrestaShop, catalogue synchronisé en continu avec Deciplus.",
      visit: 'Visiter la boutique',
    },
    outils: {
      eyebrow: 'Chapitre V — Les coulisses',
      title: 'Le réseau tourne aussi en coulisses.',
      intro:
        "Au-delà des vitrines : EAM construit les outils qui font tourner le réseau au quotidien — et le tunnel qui remplit les salles.",
      items: [
        {
          name: 'Planning Coachs',
          line: "L’application interne de planification des coachs — les créneaux des cinq salles, pilotés depuis un seul écran.",
          url: 'https://planning-bc.vercel.app',
        },
        {
          name: 'Séance d’essai offerte',
          line: "Le tunnel d’acquisition du réseau — une page, une promesse, un formulaire : la séance d’essai qui remplit les salles.",
          url: 'https://seance-offerte.boxingcenter.fr',
        },
        {
          name: 'Continuer l’aventure',
          line: "Le formulaire d’accueil des adhérents de la salle de Balma dans les cinq salles du réseau — identité, formule choisie, badge réactivé.",
          url: 'https://aventure.boxingcenter.fr',
        },
        {
          name: 'Stages enfants',
          line: "Le site des Vacances des Boxeurs — stage de boxe anglaise pour les 8–16 ans à Portet et aux Minimes, inscription et paiement en ligne.",
          url: 'https://stage.boxingcenter.fr',
        },
        {
          name: 'Cours enfants',
          line: "Le site de la boxe éducative — baby boxe et cours enfants dans les cinq salles du réseau, séance d’essai et inscription en ligne.",
          url: 'https://www.boxe-enfant.fr',
        },
      ],
      open: 'Ouvrir',
    },
    stats: {
      eyebrow: 'Les faits',
      items: [
        { value: '5', label: 'sites de salle' },
        { value: '8', label: 'sites de proximité' },
        { value: '2', label: 'clubs de boxe anglaise' },
        { value: '21', label: 'pièces en ligne au total' },
      ],
    },
    close: {
      provenance:
        "Boxing Center est un client direct d’EAM — sites de salle, sites de proximité, boutique et outils du réseau, forgés sous notre blason.",
      title: 'Votre marque mérite une arène.',
      text: "Vingt et une pièces en ligne, chaque site sur son nom de domaine — zéro duplication. Parlez-nous de votre projet : nous forgeons à cette échelle.",
      button: 'Obtenir mon devis gratuit',
    },
    back: 'Retour au registre',
  },
  privacy: {
    meta: {
      title: 'Politique de confidentialité',
      description:
        "Ce que le site EAM collecte (presque rien), ce qu'il en fait, et vos droits — sans trackers publicitaires, sans revente de données, sans cookies tiers.",
    },
    eyebrow: 'Confidentialité',
    title: 'Politique de confidentialité',
    intro:
      "La règle est courte parce que la collecte l'est aussi : ce site ne dépose aucun cookie publicitaire, n'embarque aucun tracker tiers et ne revend rien.",
    sections: [
      {
        heading: 'Ce que nous collectons',
        body: [
          "Le formulaire de contact transmet uniquement ce que vous y écrivez : nom, adresse e-mail, société (facultative) et votre message. Ces informations passent par Inlet, le service de formulaires développé par EAM, et servent exclusivement à vous répondre.",
          "La navigation elle-même ne fait l'objet d'aucun profilage : pas de cookies publicitaires, pas de pixels de suivi, pas d'outils d'analyse comportementale tiers.",
        ],
      },
      {
        heading: 'Où vont ces données',
        body: [
          "Le site est hébergé par Vercel Inc. (États-Unis), qui peut produire des journaux techniques (adresses IP, horodatages) nécessaires au fonctionnement et à la sécurité du service.",
          "Vos messages restent dans notre boîte email professionnelle le temps de la relation commerciale, puis sont supprimés. Ils ne sont jamais transmis, vendus ni utilisés à d'autres fins.",
        ],
      },
      {
        heading: 'Vos droits',
        body: [
          "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant. Une demande par le formulaire de la page Contact suffit — réponse sous 24 à 48 heures, comme pour tout le reste.",
        ],
      },
    ],
  },
  footer: {
    tagline: 'Nous forgeons des marques qui règnent.',
    madeBy: 'Forgé par EAM — Etame · Angoula · Mbosseu',
    rights: 'Tous droits réservés.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    sitemap: 'Plan du site',
    legal: 'Mentions légales',
  },
  legal: {
    eyebrow: 'Informations légales',
    title: 'Mentions légales',
    intro:
      "Informations légales relatives au site EAM — éditeur, hébergement, propriété intellectuelle, données personnelles et cookies.",
    sections: [
      {
        heading: 'Éditeur du site',
        body: [
          "Le site est édité par EAM, collectif de trois ingénieurs : Eddy Etame, Raphaël Angoula et Brad Mbosseu.",
          'Contact : le formulaire de la page Contact.',
          'Directeur de la publication : EAM.',
        ],
      },
      {
        heading: 'Hébergement',
        body: [
          'Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.',
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        body: [
          "L’ensemble du contenu de ce site — textes, visuels, code et identité graphique — est la propriété d’EAM, sauf mention contraire. Toute reproduction sans autorisation préalable est interdite.",
          'Les marques, logos et visuels des clients présentés appartiennent à leurs propriétaires respectifs ; ils figurent sur ce site à titre de références de portfolio.',
        ],
      },
      {
        heading: 'Données personnelles (RGPD)',
        body: [
          "Les informations transmises via le formulaire de contact (nom, e-mail, entreprise, message) sont acheminées par e-mail à EAM et utilisées uniquement pour répondre à votre demande. Elles n’alimentent aucune liste marketing et ne sont transmises à aucun tiers.",
          "Ce site n’utilise ni traceur, ni outil d’analyse d’audience, ni cookie publicitaire.",
          "Conformément au Règlement général sur la protection des données (RGPD), vous pouvez exercer vos droits d’accès, de rectification et de suppression par le formulaire de la page Contact.",
        ],
      },
      {
        heading: 'Cookies',
        body: [
          "Ce site ne dépose aucun cookie au-delà de ce qui est strictement nécessaire à son fonctionnement technique.",
        ],
      },
    ],
  },
  servicesPage: {
    hub: {
      eyebrow: 'Services',
      title: 'Quatre façons de travailler ensemble.',
      lead: "Chaque service est livré avec preuves — performance, données structurées, visibilité IA — par les trois ingénieurs que vous rencontrez.",
      metaTitle: 'Services — sites, e-commerce, SEO & GEO, refonte',
      metaDescription:
        "Sites sur-mesure, e-commerce, SEO & GEO, refonte : chaque projet reçoit un devis gratuit sous 24-48 h — vous parlez directement aux ingénieurs.",
    },
    quoteCta: 'Obtenir mon devis gratuit',
    quoteNote: 'Réponse sous 24-48 h · sans engagement',
    whatsappCta: 'Discuter sur WhatsApp',
    deliverablesTitle: 'Ce que vous obtenez',
    floorLabel: 'à partir de',
    floorNote: 'HT — devis précis et gratuit sous 24-48 h',
    /** Shown where a service carries no public price: the quote IS the offer. */
    hubQuote: 'Devis gratuit · 24-48 h',
    metaQuote: 'devis gratuit sous 24-48 h',
    steps: {
      title: 'Comment ça se passe',
      items: [
        'Vous nous décrivez votre projet — formulaire, e-mail ou WhatsApp.',
        'Vous recevez un devis précis et gratuit sous 24 à 48 heures.',
        'Vous validez, nous construisons — vous parlez aux ingénieurs du début à la fin.',
      ],
    },
    proofsCta: 'Voir l’étude de cas',
    receiptsCta: 'Voir nos mesures publiées — réussites et absences',
    faqTitle: 'Questions fréquentes',
    radio: {
      eyebrow: 'Offert',
      title: 'La radiographie gratuite de votre site.',
      text: "Envoyez-nous l’adresse de votre site actuel : nous vous renvoyons un audit lisible — vitesse, référencement, visibilité dans les IA, sécurité — que vous soyez client ou non.",
      cta: 'Demander ma radiographie',
    },
  },
  preuves: {
    meta: {
      title: 'Preuves — nos mesures de visibilité IA, publiées',
      description:
        "EAM mesure si ses clients (et EAM même) sont cités par ChatGPT, Bing, Google et Perplexity — et publie tout : réussites, absences, captures à l’appui.",
    },
    eyebrow: 'Preuves',
    title: 'Nous mesurons. Nous publions. Même les absences.',
    lead: "Tout le monde promet la visibilité dans les IA. Nous la mesurons — requête par requête, moteur par moteur — et nous publions les résultats ici, captures d’écran à l’appui. Y compris quand la réponse est « pas encore ».",
    method: {
      title: 'La méthode',
      steps: [
        "Des requêtes réelles que tapent de vrais prospects — pour EAM et pour nos clients.",
        'Chaque requête est posée à ChatGPT, Bing, Google et Perplexity — sans compte, sans historique.',
        "Chaque résultat est enregistré avec sa capture d’écran — cité ou non.",
        'La mesure est relancée chaque mois. Rien n’est retiré, rien n’est embelli.',
      ],
    },
    table: {
      query: 'Requête',
      target: 'Pour',
      cited: 'Cité',
      notCited: 'Pas encore',
      blocked: 'Non mesurable',
      evidence: 'Capture',
      targetEam: 'EAM',
    },
    lastRun: 'Dernière mesure',
    footnote:
      "« — » : moteur inaccessible lors de cette mesure (mur anti-robot ou connexion requise) — nous publions la capture du blocage plutôt qu’un résultat invérifiable.",
    empty:
      "Première mesure en cours — les résultats apparaîtront ici, réussites comme absences. C’est le principe.",
    cta: 'Faire mesurer votre visibilité',
  },
  // Eddy's ruling 2026-10-03: website prices leave the site — the visitor is
  // led to the conversation instead (each band opens the contact form with its
  // subject). Only the monthly SEO & GEO retainer keeps a public figure.
  pricing: {
    eyebrow: 'Votre devis',
    title: 'Un devis à la mesure de votre projet.',
    intro:
      "Chaque projet a son périmètre, chaque entreprise son budget. Choisissez ce qui vous ressemble et décrivez-nous le vôtre : vous recevez une proposition précise et gratuite sous 24 à 48 heures, sans engagement.",
    from: 'à partir de',
    cta: 'Parler de mon projet',
    offer: {
      label: 'Offert',
      text: "Maintenance optionnelle, à 50 € par mois : si vous la choisissez, les deux premiers mois sont offerts.",
    },
    note: 'Application métier, SaaS ou projet hors cadre : parlons-en, le devis est gratuit lui aussi.',
    bands: [
      {
        sujet: 'site-vitrine',
        name: 'Site vitrine sur-mesure',
        price: null as string | null,
        includes: [
          'Design sur-mesure — jamais de template',
          'SEO technique + données structurées',
          'Performance et accessibilité soignées',
        ],
      },
      {
        sujet: 'identite',
        name: 'Site immersif & identité',
        price: null as string | null,
        includes: [
          'Direction artistique complète',
          'Motion, 3D temps réel si le projet le mérite',
          "Identité déclinée du logo au pixel",
        ],
      },
      {
        sujet: 'e-commerce',
        name: 'E-commerce',
        price: null as string | null,
        includes: [
          'Tunnel de commande sans friction',
          'Paiement Stripe ou solution existante',
          'Synchronisation catalogue possible',
        ],
      },
      {
        sujet: 'seo-geo',
        name: 'SEO & GEO mensuel',
        price: '300 € / mois' as string | null,
        includes: [
          'Optimisation continue — Google et moteurs IA',
          'Données structurées et llms.txt entretenus',
          'Rapport mensuel',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page introuvable',
    text: "Cette page s’est égarée hors du blason. Revenons en terrain connu.",
    cta: "Retour à l’accueil",
  },
  errorPage: {
    title: "Un incident à l’atelier.",
    text: "Quelque chose s’est brisé en cours de forge. Réessayez — ou revenez en terrain connu.",
    retry: 'Réessayer',
  },
  meta: {
    home: {
      title: 'EAM — Sites web sur-mesure, apps métier & SEO/GEO',
      description: "EAM conçoit sites web sur-mesure, applications métier et stratégies SEO & GEO pour PME et fondateurs. France, Maroc, Afrique francophone. Devis sous 24-48 h.",
    },
    work: {
      title: 'Réalisations — sites web & applications sur-mesure',
      // Count interpolated from the data source — never stale.
      description: `${publicProjects.length} réalisations : sites vitrines, e-commerce, SaaS et outils métier — chaque étude de cas expose le problème, la réponse et le résultat.`,
    },
    studio: {
      title: "L’atelier — trois fondateurs, une agence digitale",
      description: "EAM = Etame, Angoula, Mbosseu. Agence digitale fondée en 2024 : trois ingénieurs, une obsession — des sites rapides, trouvables et taillés sur-mesure.",
    },
    contact: {
      title: 'Contact — devis site web gratuit sous 24-48 h',
      description: "Démarrez un projet avec EAM : décrivez votre besoin, les trois ingénieurs qui concevront votre site vous répondent sous 24-48 h avec un devis gratuit. WhatsApp ou email.",
    },
    legal: {
      title: 'Mentions légales',
      description:
        "Mentions légales du site EAM : éditeur, hébergement, propriété intellectuelle, données personnelles (RGPD) et cookies.",
    },
  },
}
