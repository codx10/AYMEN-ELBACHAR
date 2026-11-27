import { formatFilenameCaption, type LanguageCode } from '../../utils/portfolioHelpers';

export interface GalleryCardSpec {
  id: string;
  filename: string;
  src: string;
  caption: Record<LanguageCode, string>;
  alt: Record<LanguageCode, string>;
  angle: number;
  size: 'lg' | 'md' | 'sm';
  parallaxFactor: number;
  floatVariant: 'a' | 'b' | 'c';
}

interface GalleryMetaEntry {
  order: number;
  caption: Record<LanguageCode, string>;
  alt: Record<LanguageCode, string>;
  angle: number;
  size: 'lg' | 'md' | 'sm';
  parallaxFactor: number;
  floatVariant: 'a' | 'b' | 'c';
}

const GALLERY_METADATA: Record<string, GalleryMetaEntry> = {
  '01-marrakech-portrait.webp': {
    order: 1,
    caption: {
      en: 'Marrakech',
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    alt: {
      en: 'Aymen Elbachar seated beneath warm lit woven lamps in Marrakech',
      fr: 'Aymen Elbachar assis sous des lampes tressées illuminées à Marrakech',
      ar: 'أيمن البشار جالساً تحت مصابيح تقليدية دافئة في مراكش',
    },
    angle: -3,
    size: 'lg',
    parallaxFactor: 14,
    floatVariant: 'a',
  },
  '02-marrakech-door.webp': {
    order: 2,
    caption: {
      en: 'Always exploring',
      fr: 'Toujours en exploration',
      ar: 'في استكشاف دائم',
    },
    alt: {
      en: 'Aymen Elbachar standing beside a traditional blue wooden doorway in Marrakech',
      fr: 'Aymen Elbachar devant une porte traditionnelle bleue à Marrakech',
      ar: 'أيمن البشار بجانب باب خشبي أزرق تقليدي في مراكش',
    },
    angle: 3.5,
    size: 'lg',
    parallaxFactor: -16,
    floatVariant: 'b',
  },
  'generated-marrakech-lanterns.webp': {
    order: 3,
    caption: {
      en: 'Warm Marrakech evenings',
      fr: 'Soirées chaudes à Marrakech',
      ar: 'أمسيات مراكش الدافئة',
    },
    alt: {
      en: 'Glowing woven Moroccan lanterns casting amber and crimson shadows at night',
      fr: 'Lanternes marocaines tressées diffusant une lumière ambre et rouge',
      ar: 'فوانيس مغربية مضيئة تنثر ظلالاً ذهبية وقرمزية ليلاً',
    },
    angle: -4.5,
    size: 'md',
    parallaxFactor: 10,
    floatVariant: 'c',
  },
  'generated-circuit-board.webp': {
    order: 4,
    caption: {
      en: 'Hardware from first principles',
      fr: 'Circuits logiques et matériel',
      ar: 'الدارات والمنطق الرقمي',
    },
    alt: {
      en: 'Dark macro circuit board with glowing crimson and gold copper pathways',
      fr: 'Carte électronique sombre aux pistes lumineuses rouge et or',
      ar: 'لوحة إلكترونية داكنة بمسارات مضيئة باللون الأحمر والذهبي',
    },
    angle: 2.5,
    size: 'md',
    parallaxFactor: -12,
    floatVariant: 'a',
  },
  'generated-toubkal-sunrise.webp': {
    order: 5,
    caption: {
      en: 'Next peak: Toubkal',
      fr: 'Prochain sommet : Toubkal',
      ar: 'الوجهة القادمة: قمة توبقال',
    },
    alt: {
      en: 'High Atlas mountain ridge silhouette at crimson and gold sunrise',
      fr: 'Silhouette des sommets du Haut Atlas à l’aube rouge et or',
      ar: 'ظلال قمم الأطلس الكبير عند شروق قرمزي وذهبي',
    },
    angle: -2,
    size: 'lg',
    parallaxFactor: 18,
    floatVariant: 'b',
  },
  'generated-cycling-road.webp': {
    order: 6,
    caption: {
      en: '60+ km on open road',
      fr: 'Plus de 60 km à vélo',
      ar: 'أكثر من 60 كلم على الدراجة',
    },
    alt: {
      en: 'Lone cyclist riding along a winding mountain road under a red and gold dusk sky',
      fr: 'Cycliste solitaire sur une route de montagne au crépuscule rouge et or',
      ar: 'درّاج يسير على طريق جبلي متعرج تحت سماء غروب قرمزية وذهبية',
    },
    angle: 4,
    size: 'md',
    parallaxFactor: -14,
    floatVariant: 'c',
  },
  'generated-neon-geometry.webp': {
    order: 7,
    caption: {
      en: 'Geometry & structure',
      fr: 'Géométrie & structure',
      ar: 'الهندسة والبناء',
    },
    alt: {
      en: 'Architectural arches outlined in crimson red and warm gold neon light',
      fr: 'Arches architecturales dessinées en néon rouge et or',
      ar: 'أقواس هندسية مرسومة بإضاءة نيون حمراء وذهبية',
    },
    angle: -3.5,
    size: 'sm',
    parallaxFactor: 12,
    floatVariant: 'a',
  },
  'generated-light-waves.webp': {
    order: 8,
    caption: {
      en: 'Signals & math in motion',
      fr: 'Signaux & mathématiques',
      ar: 'الإشارات والرياضيات',
    },
    alt: {
      en: 'Harmonic crimson and gold oscilloscope light waves on a dark canvas',
      fr: 'Ondes lumineuses harmoniques rouge et or sur fond sombre',
      ar: 'موجات ضوئية متناغمة باللونين الأحمر والذهبي على خلفية داكنة',
    },
    angle: 2,
    size: 'sm',
    parallaxFactor: -10,
    floatVariant: 'b',
  },
};

const DISCOVERED_IMAGES = import.meta.glob<string>(
  './*.{webp,jpg,jpeg,png,avif}',
  {
    eager: true,
    import: 'default',
  }
);

const DEFAULT_ANGLES = [-4, 3, -2.5, 4.5, -3.5, 2];
const DEFAULT_SIZES: ('lg' | 'md' | 'sm')[] = ['md', 'lg', 'sm'];
const DEFAULT_VARIANTS: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];

export function getGalleryItems(): GalleryCardSpec[] {
  const entries = Object.entries(DISCOVERED_IMAGES).map(([path, src], index) => {
    const filename = path.split('/').pop() ?? path;
    const meta = GALLERY_METADATA[filename];
    const fallbackTitle = formatFilenameCaption(filename);

    return {
      order: meta?.order ?? 100 + index,
      spec: {
        id: filename.replace(/\.[^.]+$/, ''),
        filename,
        src,
        caption: meta?.caption ?? {
          en: fallbackTitle,
          fr: fallbackTitle,
          ar: fallbackTitle,
        },
        alt: meta?.alt ?? {
          en: `${fallbackTitle} — gallery photo`,
          fr: `${fallbackTitle} — photo de la galerie`,
          ar: `${fallbackTitle} — صورة من المعرض`,
        },
        angle: meta?.angle ?? DEFAULT_ANGLES[index % DEFAULT_ANGLES.length],
        size: meta?.size ?? DEFAULT_SIZES[index % DEFAULT_SIZES.length],
        parallaxFactor: meta?.parallaxFactor ?? (index % 2 === 0 ? 12 : -12),
        floatVariant: meta?.floatVariant ?? DEFAULT_VARIANTS[index % DEFAULT_VARIANTS.length],
      } satisfies GalleryCardSpec,
    };
  });

  entries.sort((a, b) =>
    a.order !== b.order
      ? a.order - b.order
      : a.spec.filename.localeCompare(b.spec.filename)
  );

  return entries.map((entry) => entry.spec);
}
