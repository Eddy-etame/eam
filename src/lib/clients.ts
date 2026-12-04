/**
 * Client brands for the armorial of the home page. Every entry maps to a
 * PUBLIC (non-NDA) page under /work — a case study, or a world door — so the
 * mark links straight to it. Logos are local assets (public/logos), the
 * clients' own files; the page shows each one cut into a gold mark by
 * scripts/engrave-logos.py (run it after adding or replacing a logo).
 *
 * Order alternates visual families (roundels, badges, wordmarks) so no two
 * similar marks stand side by side in a row. The roll is set for TWENTY
 * marks (4 × 5 on a phone, 5 × 4 on a tablet, 10 × 2 on a wide screen): add
 * or remove them by rows, never by one.
 *
 * HelloPhone is intentionally omitted: its only project is internal/NDA.
 * KermHosting has no usable mark (its only brand image is an AI photo
 * banner; the header is icon-font + text). Drive Pneu was left out when the
 * section was white plaques — its sole logo is a white-on-dark wordmark —
 * and has no file here yet: a mask would take it, the day the roll grows by
 * a row.
 */
export interface Client {
  name: string
  /** Path under /public. */
  logo: string
  /** Public project slug — links to the case study. */
  slug: string
}

export const clients: Client[] = [
  { name: 'Boxing Center', logo: '/logos/boxing-center.png', slug: 'boxing-center' },
  { name: "Chicken Ben's", logo: '/logos/chicken-bens.png', slug: 'chicken-bens' },
  { name: 'JCBoyang Conseil', logo: '/logos/jcboyang-conseil.png', slug: 'jcboyang-conseil' },
  // TMBC and Matos de Boxe: their own logo files (the club's nav logo; the
  // store's logo.png). Boutique de Boxe has no wordmark file — its header
  // logo is typeset in the page — so no mark.
  { name: 'TMBC', logo: '/logos/tmbc.png', slug: 'tmbc' },
  { name: "Marché de Mo'", logo: '/logos/marche-de-mo.png', slug: 'marche-de-mo' },
  { name: 'THE 911', logo: '/logos/the-911.svg', slug: 'the-911' },
  { name: 'La Brigade Mobile', logo: '/logos/la-brigade-mobile.png', slug: 'la-brigade-mobile' },
  { name: 'Matos de Boxe', logo: '/logos/matos-de-boxe.png', slug: 'matos-de-boxe' },
  { name: 'Mon Boum', logo: '/logos/mon-boum.png', slug: 'mon-boum' },
  // The salon's own header wordmark (copper on transparent), as served on its site.
  { name: 'Nelly Coiffure', logo: '/logos/nelly-coiffure.png', slug: 'nelly-coiffure' },
  // The association's own badge, as published on its site (orange ground).
  { name: 'Noble Art Portésien', logo: '/logos/noble-art-portesien.png', slug: 'noble-art-portesien' },
  // The media's own tile (dark ground, navy wordmark, red cage P) — cropped
  // to the wordmark, the tile kept as the brand's own ground.
  { name: 'PRISE MMA', logo: '/logos/prise-mma.png', slug: 'prise-mma' },
  // The media's own wordmark (charcoal + slate, off-white ground), cut from
  // the logo file in its repo — a light wordmark between two dark grounds.
  { name: 'Combat Boxe', logo: '/logos/combat-boxe.png', slug: 'combat-boxe' },
  { name: 'Beldi Fusion', logo: '/logos/beldi-fusion.png', slug: 'beldi-fusion' },
  { name: 'ID SKILLZ', logo: '/logos/id-skillz.png', slug: 'id-skillz' },
  { name: 'Temps Dance', logo: '/logos/temps-dance.png', slug: 'temps-dance' },
  { name: 'NYC Cookies Casablanca', logo: '/logos/nyc-cookies.png', slug: 'nyc-cookies' },
  { name: 'Un Rire Pour un Enfant', logo: '/logos/un-rire-pour-un-enfant.png', slug: 'un-rire-pour-un-enfant' },
  // Microdidact (provenance, not a client) and Inlet (house product, no one
  // "chose us" there) are deliberately NOT in this roll: it is client trust.
  { name: 'Pièces Auto Colomiers', logo: '/logos/pieces-auto-colomiers.png', slug: 'pieces-auto-colomiers' },
  { name: 'DecoShop', logo: '/logos/decoshop.svg', slug: 'decoshop-vitrine' },
]
