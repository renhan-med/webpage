// Single source of truth for localized URL slugs. Plain .mjs so astro.config.mjs can import it too.
// PageId -> slug per locale ('' = locale root). Paths include the site's base path (see src/site.mjs).
import { withBase } from '../site.mjs';

export const locales = /** @type {const} */ (['pl', 'en', 'uk']);
export const defaultLocale = 'pl';

/** The main pages (navigation, footer). */
export const mainSlugs = /** @type {const} */ ({
  home: { pl: '', en: '', uk: '' },
  offer: { pl: 'oferta', en: 'offer', uk: 'propozytsiia' },
  rental: { pl: 'wypozyczalnia', en: 'rental', uk: 'prokat' },
  advice: { pl: 'doradztwo', en: 'advice', uk: 'konsultatsii' },
  funding: { pl: 'dofinansowania', en: 'funding', uk: 'finansuvannia' },
  about: { pl: 'o-nas', en: 'about', uk: 'pro-nas' },
  contact: { pl: 'kontakt', en: 'contact', uk: 'kontakty' },
});

/**
 * One sub-page per offer category, under the offer page. Ids start with `category-`; each one is
 * used by exactly one category in src/data/categories.ts (`page`). A new category = one line here
 * + one object there.
 */
export const categorySlugs = /** @type {const} */ ({
  'category-living': { pl: 'oferta/salon-i-codziennosc', en: 'offer/living-room-and-daily-life', uk: 'propozytsiia/vitalnia-i-povsiakdennia' },
  'category-bathroom': { pl: 'oferta/lazienka-i-kapiel', en: 'offer/bathroom-and-bathing', uk: 'propozytsiia/vanna-kimnata-i-kupannia' },
  'category-toilet': { pl: 'oferta/toaleta-i-higiena', en: 'offer/toilet-and-hygiene', uk: 'propozytsiia/tualet-i-hihiiena' },
  'category-kitchen': { pl: 'oferta/kuchnia', en: 'offer/kitchen', uk: 'propozytsiia/kukhnia' },
  'category-bedroom': { pl: 'oferta/sypialnia-i-transfer', en: 'offer/bedroom-and-transfers', uk: 'propozytsiia/spalnia-i-peremishchennia' },
  'category-garden': { pl: 'oferta/ogrod-i-taras', en: 'offer/garden-and-terrace', uk: 'propozytsiia/sad-i-terasa' },
  'category-stairs': { pl: 'oferta/schody-i-bariery', en: 'offer/stairs-and-barriers', uk: 'propozytsiia/skhody-i-bariery' },
  'category-mobility': { pl: 'oferta/wozki-i-mobilnosc', en: 'offer/wheelchairs-and-mobility', uk: 'propozytsiia/krisla-kolisni-i-mobilnist' },
  'category-walking': { pl: 'oferta/kule-laski-i-balkoniki', en: 'offer/crutches-sticks-and-frames', uk: 'propozytsiia/mylytsi-trostyny-i-khodunky' },
  'category-orthotics': { pl: 'oferta/protezy-i-ortotyka', en: 'offer/prosthetics-and-orthotics', uk: 'propozytsiia/protezuvannia-i-ortezuvannia' },
  'category-rehabilitation': { pl: 'oferta/rehabilitacja', en: 'offer/rehabilitation', uk: 'propozytsiia/reabilitatsiia' },
  'category-lymphoedema': {
    pl: 'oferta/obrzeki-limfatyczne-i-kompresjoterapia',
    en: 'offer/lymphoedema-and-compression-therapy',
    uk: 'propozytsiia/limfatychni-nabriaky-i-kompresiina-terapiia',
  },
});

/** Every page: the main pages, then the category sub-pages. */
export const slugs = /** @type {const} */ ({ ...mainSlugs, ...categorySlugs });

/**
 * @param {keyof typeof slugs} page
 * @param {(typeof locales)[number]} locale
 */
export function pathFor(page, locale) {
  return withBase(routeFor(page, locale));
}

/**
 * The page's route inside the site, WITHOUT the base path (`/oferta/`): for getStaticPaths,
 * where Astro adds the base itself. Links must use `pathFor`.
 * @param {keyof typeof slugs} page
 * @param {(typeof locales)[number]} locale
 */
export function routeFor(page, locale) {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const slug = slugs[page][locale];
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}
