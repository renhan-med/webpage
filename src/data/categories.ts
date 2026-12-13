import type { ImageMetadata } from 'astro';
import type { PictogramName } from '../assets/pictograms';
import type { Localized } from '../i18n/config';
import { typesetData } from '../i18n/typeset';
import type { CategoryPageId } from '../i18n/routes';

import bathroomPhoto from '../assets/photos/lazienka.jpg';
import bedsPhoto from '../assets/photos/lozka-rehabilitacyjne.jpg';
import compressionPhoto from '../assets/photos/obrzeki-limfatyczne.jpg';
import crutchesPhoto from '../assets/photos/kule-laski.jpg';
import dailyAidsPhoto from '../assets/photos/pomoce-codzienne.jpg';
import framesPhoto from '../assets/photos/balkoniki-rollatory.jpg';
import gardenPhoto from '../assets/photos/ogrod-taras.jpg';
import hoistPhoto from '../assets/photos/podnosniki-transfer.jpg';
import kitchenPhoto from '../assets/photos/kuchnia.jpg';
import livingPhoto from '../assets/photos/salon.jpg';
import orthoAnklePhoto from '../assets/photos/ortezy-stopy-stawu-skokowego.jpg';
import orthoKneePhoto from '../assets/photos/ortezy-kolana.jpg';
import orthoLowerLimbPhoto from '../assets/photos/ortezy-konczyn-dolnych.jpg';
import orthoSpinePhoto from '../assets/photos/ortezy-kregoslupa.jpg';
import orthoWristPhoto from '../assets/photos/ortezy-nadgarstka-dloni.jpg';
import prostheticsPhoto from '../assets/photos/protezy-ortotyka.jpg';
import rampPhoto from '../assets/photos/likwidacja-barier.jpg';
import rehabPhoto from '../assets/photos/rehabilitacja.jpg';
import stairsPhoto from '../assets/photos/schody-bariery.jpg';
import toiletPhoto from '../assets/photos/toaleta.jpg';
import wheelchairPhoto from '../assets/photos/wozki.jpg';

/*
 * The offer: twelve categories, each with its own sub-page (route in src/i18n/slugs.mjs, `categorySlugs`).
 * Everything below is data. The home tiles, the offer overview, the category pages and the
 * contact-form prefill (`?topic=equipment&item=<category id>`) all read it.
 *
 * Adding content needs no template changes:
 * - a product type the client offers   -> `items` (or a subcategory's `items`);
 * - a concrete product (with maker)     -> `products` (or a subcategory's `products`);
 * - a sub-category                      -> `subcategories`;
 * - a photo                             -> import it above and set `photo` (credit it in src/assets/photos/credits.json).
 * A category with no items and no products (in it or its subcategories) is shown as "offer in preparation".
 * Facts only from the client: no brands, prices or claims that are not in their materials.
 */

/** A photo with its alt text in every language. Shown no wider than its own pixel width. */
export interface Photo {
  src: ImageMetadata;
  alt: Localized;
  /**
   * The file has thin white edges or rounded corners left over from the client's PDF export:
   * the picture is shown slightly zoomed so they never show. Drop it once the original arrives.
   */
  trim?: boolean;
}

/** A product type (not a brand or model), with its pictogram. */
export interface CategoryItem {
  name: Localized;
  /** Without a pictogram the item shows its category's. */
  pictogram?: PictogramName;
}

/** A concrete product, once the client names one. Manufacturer names are not translated. */
export interface Product {
  name: Localized;
  manufacturer?: string;
  description?: Localized;
  photo?: Photo;
}

export interface Subcategory {
  /** Stable id: the `#anchor` on the category page. */
  id: string;
  name: Localized;
  summary?: Localized;
  photo?: Photo;
  items?: CategoryItem[];
  products?: Product[];
}

export interface Category {
  /** Stable id: `#anchor` on the offer page and `?item=` in the contact form. */
  id: string;
  /** The category's own sub-page (src/i18n/slugs.mjs). */
  page: CategoryPageId;
  /** RenHan pictogram (src/assets/pictograms). */
  pictogram: PictogramName;
  name: Localized;
  /** One sentence: what the category is for. */
  summary: Localized;
  /** Main photo: the home tile, the offer overview and the top of the category page. */
  photo?: Photo;
  /** More photos for the category page only (small, no captions). */
  gallery?: Photo[];
  /** Product types offered now (from the client's specification). */
  items: CategoryItem[];
  subcategories?: Subcategory[];
  products?: Product[];
}

export const categories: Category[] = typesetData([
  {
    id: 'living',
    page: 'category-living',
    pictogram: 'ortho-comfort',
    name: { pl: 'Salon i codzienność', en: 'Living room and daily life', uk: 'Вітальня і повсякдення' },
    summary: {
      pl: 'Rozwiązania, które ułatwiają codzienne czynności w domu.',
      en: 'Aids that make everyday tasks at home easier.',
      uk: 'Рішення, які полегшують щоденні справи вдома.',
    },
    photo: {
      src: livingPhoto,
      alt: {
        pl: 'Uśmiechnięta kobieta na wózku z kubkiem w dłoni w jasnym salonie.',
        en: 'A smiling woman in a wheelchair holding a mug in a bright living room.',
        uk: 'Усміхнена жінка на кріслі колісному з горнятком у світлій вітальні.',
      },
    },
    gallery: [
      {
        src: dailyAidsPhoto,
        trim: true,
        alt: {
          pl: 'Chwytak i długa łyżka do butów na kanapie.',
          en: 'A reacher and a long shoehorn on a sofa.',
          uk: 'Захоплювач і довга ложка для взуття на дивані.',
        },
      },
    ],
    items: [
      {
        name: {
          pl: 'Produkty wspierające codzienne funkcjonowanie',
          en: 'Daily living aids',
          uk: 'Вироби для повсякденного побуту',
        },
        pictogram: 'ortho-comfort',
      },
      {
        name: {
          pl: 'Wyposażenie zwiększające bezpieczeństwo i samodzielność',
          en: 'Fittings for safety and independence',
          uk: 'Обладнання для безпеки й самостійності',
        },
        pictogram: 'home-safety',
      },
    ],
  },
  {
    id: 'bathroom',
    page: 'category-bathroom',
    pictogram: 'bathroom',
    name: { pl: 'Łazienka i kąpiel', en: 'Bathroom and bathing', uk: 'Ванна кімната і купання' },
    summary: {
      pl: 'Wyposażenie, które zwiększa bezpieczeństwo i samodzielność w łazience.',
      en: 'Fittings that make the bathroom safer and help people manage on their own.',
      uk: 'Обладнання, яке робить ванну кімнату безпечнішою і допомагає бути самостійнішим.',
    },
    photo: {
      src: bathroomPhoto,
      alt: {
        pl: 'Kobieta na wózku w jasnej łazience z wanną z drzwiczkami i uchwytami.',
        en: 'A woman in a wheelchair in a bright bathroom with a walk-in bath and grab rails.',
        uk: 'Жінка на кріслі колісному у світлій ванній кімнаті з ванною з дверцятами та поручнями.',
      },
    },
    items: [
      { name: { pl: 'Uchwyty', en: 'Grab rails', uk: 'Поручні' }, pictogram: 'grab-rail' },
      { name: { pl: 'Krzesełka', en: 'Shower chairs', uk: 'Стільці для ванної' }, pictogram: 'shower-chair' },
      { name: { pl: 'Taborety', en: 'Shower stools', uk: 'Табурети для ванної' }, pictogram: 'stool' },
      {
        name: {
          pl: 'Rozwiązania do wanny i prysznica',
          en: 'Bath and shower aids',
          uk: 'Пристосування для ванни й душу',
        },
        pictogram: 'bath-board',
      },
    ],
  },
  {
    id: 'toilet',
    page: 'category-toilet',
    pictogram: 'grab-rail',
    name: { pl: 'Toaleta i higiena', en: 'Toilet and hygiene', uk: 'Туалет і гігієна' },
    summary: {
      pl: 'Rozwiązania, które ułatwiają korzystanie z toalety i codzienną higienę.',
      en: 'Solutions that make using the toilet and daily hygiene easier.',
      uk: 'Рішення, які полегшують користування туалетом і щоденну гігієну.',
    },
    photo: {
      src: toiletPhoto,
      alt: {
        pl: 'Kobieta na wózku myje ręce przy umywalce w toalecie z uchwytami przy sedesie.',
        en: 'A woman in a wheelchair washing her hands at a basin in a toilet with grab rails by the WC.',
        uk: 'Жінка на кріслі колісному миє руки біля умивальника в туалеті з поручнями біля унітаза.',
      },
    },
    items: [],
  },
  {
    id: 'kitchen',
    page: 'category-kitchen',
    pictogram: 'home-safety',
    name: { pl: 'Kuchnia', en: 'Kitchen', uk: 'Кухня' },
    summary: {
      pl: 'Rozwiązania, które ułatwiają samodzielne korzystanie z kuchni.',
      en: 'Solutions that help people use the kitchen on their own.',
      uk: 'Рішення, які допомагають самостійно користуватися кухнею.',
    },
    photo: {
      src: kitchenPhoto,
      alt: {
        pl: 'Kobieta na wózku sięga po kubek z półki w jasnej kuchni.',
        en: 'A woman in a wheelchair reaching for a mug on a shelf in a bright kitchen.',
        uk: 'Жінка на кріслі колісному тягнеться по горнятко на полиці у світлій кухні.',
      },
    },
    items: [],
  },
  {
    id: 'bedroom',
    page: 'category-bedroom',
    pictogram: 'care-bed',
    name: { pl: 'Sypialnia i transfer', en: 'Bedroom and transfers', uk: 'Спальня і переміщення' },
    summary: {
      pl: 'Wyposażenie do codziennej opieki nad bliską osobą i do bezpiecznego przesiadania się.',
      en: 'Equipment for everyday care of a family member and for moving safely from one place to another.',
      uk: 'Обладнання для щоденного догляду за близькою людиною і для безпечного пересаджування.',
    },
    photo: {
      src: bedsPhoto,
      trim: true,
      alt: {
        pl: 'Łóżko rehabilitacyjne z drewnianą ramą w jasnej sypialni.',
        en: 'A care bed with a wooden frame in a bright bedroom.',
        uk: 'Реабілітаційне ліжко з дерев’яною рамою у світлій спальні.',
      },
    },
    items: [
      { name: { pl: 'Poduszki', en: 'Cushions', uk: 'Подушки' }, pictogram: 'cushion' },
      {
        name: {
          pl: 'Wyposażenie wspierające opiekę',
          en: 'Other care equipment',
          uk: 'Обладнання для догляду',
        },
        pictogram: 'rehab-care',
      },
    ],
    subcategories: [
      {
        id: 'beds',
        name: { pl: 'Łóżka i materace', en: 'Beds and mattresses', uk: 'Ліжка й матраци' },
        photo: {
          src: bedsPhoto,
          trim: true,
          alt: {
            pl: 'Łóżko rehabilitacyjne z drewnianą ramą w jasnej sypialni.',
            en: 'A care bed with a wooden frame in a bright bedroom.',
            uk: 'Реабілітаційне ліжко з дерев’яною рамою у світлій спальні.',
          },
        },
        items: [
          { name: { pl: 'Łóżka rehabilitacyjne', en: 'Care beds', uk: 'Реабілітаційні ліжка' }, pictogram: 'care-bed' },
          { name: { pl: 'Materace', en: 'Mattresses', uk: 'Матраци' }, pictogram: 'mattress' },
        ],
      },
      {
        id: 'transfer',
        name: { pl: 'Podnośniki i transfer', en: 'Hoists and transfers', uk: 'Підйомники й переміщення' },
        photo: {
          src: hoistPhoto,
          trim: true,
          alt: {
            pl: 'Opiekunka pomaga starszemu mężczyźnie siedzącemu w nosidle podnośnika.',
            en: 'A carer helping an older man seated in the sling of a patient hoist.',
            uk: 'Доглядальниця допомагає літньому чоловікові, який сидить у підвісі підйомника.',
          },
        },
        items: [
          { name: { pl: 'Podnośniki', en: 'Patient hoists', uk: 'Підйомники' }, pictogram: 'hoist' },
          { name: { pl: 'Sprzęt do transferu', en: 'Transfer aids', uk: 'Засоби для переміщення' }, pictogram: 'transfer' },
        ],
      },
    ],
  },
  {
    id: 'garden',
    page: 'category-garden',
    pictogram: 'seated-figure',
    name: { pl: 'Ogród i taras', en: 'Garden and terrace', uk: 'Сад і тераса' },
    summary: {
      pl: 'Rozwiązania, które ułatwiają korzystanie z ogrodu i tarasu.',
      en: 'Solutions that make the garden and terrace easier to use.',
      uk: 'Рішення, які полегшують користування садом і терасою.',
    },
    photo: {
      src: gardenPhoto,
      alt: {
        pl: 'Kobieta na wózku na równej ścieżce w ogrodzie przy tarasie.',
        en: 'A woman in a wheelchair on a level garden path next to a terrace.',
        uk: 'Жінка на кріслі колісному на рівній садовій доріжці біля тераси.',
      },
    },
    items: [],
  },
  {
    id: 'stairs',
    page: 'category-stairs',
    pictogram: 'ramp',
    name: {
      pl: 'Schody i bariery architektoniczne',
      en: 'Stairs and architectural barriers',
      uk: 'Сходи та архітектурні бар’єри',
    },
    summary: {
      pl: 'Rozwiązania, które pomagają pokonywać schody, progi i inne bariery.',
      en: 'Solutions that help with stairs, thresholds and other barriers.',
      uk: 'Рішення, які допомагають долати сходи, пороги та інші бар’єри.',
    },
    photo: {
      src: stairsPhoto,
      alt: {
        pl: 'Kobieta na wózku na platformie przyschodowej w jasnym domu.',
        en: 'A woman in a wheelchair on a stair platform lift in a bright home.',
        uk: 'Жінка на кріслі колісному на платформному підйомнику біля сходів у світлому домі.',
      },
    },
    gallery: [
      {
        src: rampPhoto,
        trim: true,
        alt: {
          pl: 'Podjazd z poręczami przed wejściem do budynku.',
          en: 'A ramp with handrails in front of a building entrance.',
          uk: 'Пандус із поручнями перед входом до будинку.',
        },
      },
    ],
    items: [],
  },
  {
    id: 'mobility',
    page: 'category-mobility',
    pictogram: 'wheelchair',
    name: { pl: 'Wózki i mobilność', en: 'Wheelchairs and mobility', uk: 'Крісла колісні та мобільність' },
    summary: {
      pl: 'Sprzęt, który wspiera poruszanie się w domu i poza nim.',
      en: 'Equipment that helps with getting around, at home and outside.',
      uk: 'Обладнання, яке допомагає пересуватися вдома і поза домом.',
    },
    photo: {
      src: wheelchairPhoto,
      trim: true,
      alt: {
        pl: 'Starszy mężczyzna na wózku elektrycznym w parku.',
        en: 'An older man in a powered wheelchair in a park.',
        uk: 'Літній чоловік на електричному кріслі колісному в парку.',
      },
    },
    items: [
      { name: { pl: 'Wózki', en: 'Wheelchairs', uk: 'Крісла колісні' }, pictogram: 'wheelchair' },
      {
        name: {
          pl: 'Inne rozwiązania wspierające poruszanie się',
          en: 'Other mobility aids',
          uk: 'Інші засоби для пересування',
        },
        pictogram: 'mobility',
      },
    ],
  },
  {
    id: 'walking',
    page: 'category-walking',
    pictogram: 'walking-frame',
    name: { pl: 'Kule, laski i balkoniki', en: 'Crutches, walking sticks and frames', uk: 'Милиці, тростини та ходунки' },
    summary: {
      pl: 'Sprzęt, który daje podparcie przy chodzeniu.',
      en: 'Equipment that gives support when walking.',
      uk: 'Обладнання, яке дає опору під час ходьби.',
    },
    photo: {
      src: crutchesPhoto,
      trim: true,
      alt: {
        pl: 'Kobieta idzie parkową alejką o dwóch kulach łokciowych.',
        en: 'A woman walking along a park path on two elbow crutches.',
        uk: 'Жінка йде парковою алеєю на двох ліктьових милицях.',
      },
    },
    gallery: [
      {
        src: framesPhoto,
        trim: true,
        alt: {
          pl: 'Opiekunka pomaga starszej kobiecie chodzić z balkonikiem w salonie.',
          en: 'A carer helping an older woman walk with a walking frame in a living room.',
          uk: 'Доглядальниця допомагає літній жінці ходити з ходунками у вітальні.',
        },
      },
    ],
    items: [
      { name: { pl: 'Balkoniki', en: 'Walking frames', uk: 'Ходунки' }, pictogram: 'walking-frame' },
      { name: { pl: 'Chodziki', en: 'Rollators', uk: 'Ролятори' }, pictogram: 'rollator' },
      { name: { pl: 'Kule', en: 'Crutches', uk: 'Милиці' }, pictogram: 'crutches' },
      { name: { pl: 'Laski', en: 'Walking sticks', uk: 'Тростини' }, pictogram: 'cane' },
    ],
  },
  {
    id: 'orthotics',
    page: 'category-orthotics',
    pictogram: 'orthosis',
    name: { pl: 'Protezy i ortotyka', en: 'Prosthetics and orthotics', uk: 'Протезування та ортезування' },
    summary: {
      pl: 'Produkty ortopedyczne, które wspierają codzienne funkcjonowanie.',
      en: 'Orthopaedic products that support everyday life.',
      uk: 'Ортопедичні вироби, які підтримують у повсякденному житті.',
    },
    photo: {
      src: prostheticsPhoto,
      trim: true,
      alt: {
        pl: 'Mężczyzna z protezą nogi idzie parkową alejką.',
        en: 'A man with a prosthetic leg walking along a park path.',
        uk: 'Чоловік із протезом ноги йде парковою алеєю.',
      },
    },
    items: [
      { name: { pl: 'Ortezy', en: 'Orthoses', uk: 'Ортези' }, pictogram: 'orthosis' },
      { name: { pl: 'Stabilizatory', en: 'Braces and supports', uk: 'Фіксатори' }, pictogram: 'wrist-brace' },
    ],
    // Kinds of orthoses, each with the client's photo. Products come later (`products`).
    subcategories: [
      {
        id: 'knee',
        name: { pl: 'Ortezy kolana', en: 'Knee orthoses', uk: 'Ортези для коліна' },
        photo: {
          src: orthoKneePhoto,
          alt: {
            pl: 'Kilka ortez i stabilizatorów kolana w rzędzie.',
            en: 'Several knee orthoses and braces in a row.',
            uk: 'Кілька ортезів і фіксаторів для коліна в ряд.',
          },
        },
      },
      {
        id: 'spine',
        name: { pl: 'Ortezy kręgosłupa', en: 'Spinal orthoses', uk: 'Ортези для хребта' },
        photo: {
          src: orthoSpinePhoto,
          alt: {
            pl: 'Ortezy kręgosłupa i pasy stabilizujące.',
            en: 'Spinal orthoses and support belts.',
            uk: 'Ортези для хребта та підтримувальні пояси.',
          },
        },
      },
      {
        id: 'lower-limb',
        name: { pl: 'Ortezy kończyn dolnych', en: 'Lower-limb orthoses', uk: 'Ортези для нижніх кінцівок' },
        photo: {
          src: orthoLowerLimbPhoto,
          alt: {
            pl: 'Ortezy kończyn: kolana, podudzia i stopy.',
            en: 'Limb orthoses for the knee, lower leg and foot.',
            uk: 'Ортези для кінцівок: коліна, гомілки та стопи.',
          },
        },
      },
      {
        id: 'wrist',
        name: { pl: 'Ortezy nadgarstka i dłoni', en: 'Wrist and hand orthoses', uk: 'Ортези для зап’ястя і кисті' },
        photo: {
          src: orthoWristPhoto,
          alt: {
            pl: 'Ortezy i stabilizatory nadgarstka oraz dłoni.',
            en: 'Wrist and hand orthoses and braces.',
            uk: 'Ортези та фіксатори для зап’ястя і кисті.',
          },
        },
      },
      {
        id: 'ankle',
        name: {
          pl: 'Ortezy stopy i stawu skokowego',
          en: 'Foot and ankle orthoses',
          uk: 'Ортези для стопи та гомілковостопного суглоба',
        },
        photo: {
          src: orthoAnklePhoto,
          alt: {
            pl: 'Ortezy stopy i stawu skokowego, w tym but ortopedyczny.',
            en: 'Foot and ankle orthoses, including a walker boot.',
            uk: 'Ортези для стопи та гомілковостопного суглоба, зокрема ортопедичний черевик.',
          },
        },
      },
    ],
  },
  {
    id: 'rehabilitation',
    page: 'category-rehabilitation',
    pictogram: 'rehab-care',
    name: { pl: 'Rehabilitacja', en: 'Rehabilitation', uk: 'Реабілітація' },
    summary: {
      pl: 'Sprzęt, który wspiera rehabilitację.',
      en: 'Equipment that supports rehabilitation.',
      uk: 'Обладнання, яке підтримує реабілітацію.',
    },
    photo: {
      src: rehabPhoto,
      trim: true,
      alt: {
        pl: 'Fizjoterapeuta ćwiczy z kobietą z taśmą oporową na macie.',
        en: 'A physiotherapist exercising with a woman using a resistance band on a mat.',
        uk: 'Фізіотерапевт займається з жінкою з еластичною стрічкою на килимку.',
      },
    },
    items: [],
  },
  {
    id: 'lymphoedema',
    page: 'category-lymphoedema',
    pictogram: 'compression',
    name: {
      pl: 'Obrzęki limfatyczne i kompresjoterapia',
      en: 'Lymphoedema and compression therapy',
      uk: 'Лімфатичні набряки та компресійна терапія',
    },
    summary: {
      pl: 'Wyroby uciskowe stosowane w kompresjoterapii.',
      en: 'Compression products used in compression therapy.',
      uk: 'Компресійні вироби для компресійної терапії.',
    },
    photo: {
      src: compressionPhoto,
      trim: true,
      alt: {
        pl: 'Kobieta siedząca na sofie zakłada podkolanówkę uciskową.',
        en: 'A woman sitting on a sofa putting on a knee-high compression stocking.',
        uk: 'Жінка, сидячи на дивані, вдягає компресійну панчоху до коліна.',
      },
    },
    items: [{ name: { pl: 'Wyroby uciskowe', en: 'Compression products', uk: 'Компресійні вироби' }, pictogram: 'compression' }],
  },
]);

const hasContent = (part: { items?: CategoryItem[]; products?: Product[] }) =>
  (part.items?.length ?? 0) > 0 || (part.products?.length ?? 0) > 0;

/** True when nothing is offered in the category yet: it is then marked "offer in preparation". */
export function inPreparation(category: Category): boolean {
  return !hasContent(category) && !(category.subcategories ?? []).some(hasContent);
}

/** Every product type in the category, its own and its subcategories', in order. */
export function allItems(category: Category): CategoryItem[] {
  return [...category.items, ...(category.subcategories ?? []).flatMap((sub) => sub.items ?? [])];
}

export function categoryByPage(page: CategoryPageId): Category {
  const category = categories.find((entry) => entry.page === page);
  if (!category) throw new Error(`No category for page ${page}`);
  return category;
}
