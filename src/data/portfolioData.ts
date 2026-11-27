/**
 * Centralized portfolio copy & translations (EN / FR / AR).
 * Edit this file to update text, links, or project details across all 3 languages.
 */

import type { LanguageCode } from '../utils/portfolioHelpers';

export interface JourneyItem {
  id: string;
  title: string;
  place: string;
  period: string;
  kind: 'education' | 'experience';
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  expandedLines: [string, string];
  tech: string[];
  status: string;
  githubUrl: string | null;
  demoUrl: string | null;
}

export interface PortfolioTranslation {
  nav: {
    about: string;
    journey: string;
    projects: string;
    skills: string;
    gallery: string;
    contact: string;
  };
  controls: {
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    skipIntro: string;
  };
  hero: {
    locationLine: string;
    name: string;
    roles: string[];
    intro: string;
    ctaProjects: string;
    ctaCv: string;
    photoAlt: string;
    orbitChips: string[];
  };
  about: {
    title: string;
    sentences: [string, string];
    traits: string[];
  };
  journey: {
    title: string;
    items: JourneyItem[];
  };
  projects: {
    title: string;
    hint: string;
    expandLabel: string;
    collapseLabel: string;
    githubLabel: string;
    demoLabel: string;
    items: ProjectItem[];
  };
  skills: {
    title: string;
    items: string[];
  };
  gallery: {
    title: string;
    subtitle: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    linkedinLabel: string;
    locationLabel: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
  };
  footer: {
    copyright: string;
    city: string;
    backToTop: string;
  };
}

export const PROFILE_META = {
  fullName: 'Aymen Elbachar',
  email: 'aymanoff0@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/elbachar-aymen/',
  city: {
    en: 'Marrakech, Morocco',
    fr: 'Marrakech, Maroc',
    ar: 'مراكش، المغرب',
  },
  photoUrl: '/assets/aistudio/IMG_8370_54d1c53e.webp',
  cvPdfUrl: '/assets/aistudio/Professional_Resume_ce10ef41.pdf',
};

export const PORTFOLIO_CONTENT: Record<LanguageCode, PortfolioTranslation> = {
  en: {
    nav: {
      about: 'About',
      journey: 'Journey',
      projects: 'Projects',
      skills: 'Skills',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    controls: {
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipIntro: 'Skip intro',
    },
    hero: {
      locationLine: 'ENSA Marrakech (CP1) · Marrakech, Morocco',
      name: 'Aymen Elbachar',
      roles: ['Engineering student', 'Builder', 'Curious by nature', 'Future engineer'],
      intro:
        'From accounting ledgers to logic circuits and Python. I build from first principles with curiosity and momentum.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV',
      photoAlt: 'Portrait of Aymen Elbachar seated beneath warm lit woven lamps in Marrakech',
      orbitChips: ['Python', 'Logic', 'ML', 'Marrakech'],
    },
    about: {
      title: 'About',
      sentences: [
        'I left a career in accounting, went back to intensive study, and earned my seat in the 2026 ENSA Marrakech engineering competition.',
        'I pair business and finance discipline with hands-on building in circuits, Python, and AI tools—always staying curious and joyful.',
      ],
      traits: ['Ambitious', 'Curious', 'Risk-taker', 'Joyful'],
    },
    journey: {
      title: 'Journey',
      items: [
        {
          id: 'ensa',
          title: 'Cycle Ingénieur (CP1)',
          place: 'ENSA Marrakech',
          period: '2026 – Present',
          kind: 'education',
        },
        {
          id: 'rm-expertise',
          title: 'Aide Comptable',
          place: 'RM Expertise',
          period: '2025 – 2026',
          kind: 'experience',
        },
        {
          id: 'moriox',
          title: 'Accounting Training',
          place: 'Moriox Academy',
          period: '2024 – 2025',
          kind: 'education',
        },
        {
          id: 'al-nour',
          title: 'Accounting Training / Assistant Contrôleur de Gestion',
          place: 'Groupe AL Nour',
          period: '2024 – 2025',
          kind: 'experience',
        },
        {
          id: 'fsjes',
          title: 'Licence en Gestion des Entreprises',
          place: 'FSJES Marrakech',
          period: '2021 – 2024',
          kind: 'education',
        },
      ],
    },
    projects: {
      title: 'Projects',
      hint: 'Select any card to reveal architecture notes.',
      expandLabel: 'Details',
      collapseLabel: 'Close',
      githubLabel: 'GitHub',
      demoLabel: 'Live Demo',
      items: [
        {
          id: '8bit-computer',
          title: '8-Bit Computer',
          summary: 'Prototyped in Minecraft redstone, then rebuilt cleanly in Logisim.',
          expandedLines: [
            'Built an 8-bit ripple-carry adder by chaining 8 individual full adders from XOR, AND, and OR gates.',
            'Designed to verify binary arithmetic step by step from transistor-level logic up.',
          ],
          tech: ['Logisim', 'Digital Logic', '8-Bit Adder', 'Minecraft'],
          status: 'In progress',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'stock-prediction',
          title: 'Stock Price Prediction',
          summary: 'Python machine learning pipeline exploring financial time-series forecasting.',
          expandedLines: [
            'Fetches market history with yfinance, prepares features in pandas and numpy, and plots trends via matplotlib.',
            'Tests baseline regressions and neural experiments using scikit-learn and PyTorch.',
          ],
          tech: ['Python', 'NumPy', 'Pandas', 'PyTorch', 'scikit-learn'],
          status: 'In progress · Learning',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'ascii-ring',
          title: 'Spinning ASCII Ring',
          summary: 'Real-time rotating ring of ASCII characters rendered smoothly in Python.',
          expandedLines: [
            'Uses trigonometric projection inside a lightweight tkinter canvas loop.',
            'Calculates frame-by-frame rotation angles and character depth without external engines.',
          ],
          tech: ['Python', 'tkinter', 'Trigonometry'],
          status: 'Completed',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'life-os',
          title: 'Personal Life-OS',
          summary: 'Local AI-assisted weekly planner, habit tracker, and accountability system.',
          expandedLines: [
            'Built with Python, Flask, and a local database to structure study blocks and daily habits at ENSA.',
            'Developed in collaboration with AI coding agents for rapid iteration and clean tracking.',
          ],
          tech: ['Python', 'Flask', 'Database', 'AI Agents'],
          status: 'Active',
          githubUrl: null,
          demoUrl: null,
        },
      ],
    },
    skills: {
      title: 'Skills',
      items: [
        'Python',
        'Logisim Logic Circuits',
        'Flask',
        'PyTorch',
        'scikit-learn',
        'NumPy & Pandas',
        'AI Agents & Prompting',
        'Bookkeeping',
        'Tax Declarations',
        'Bank Reconciliations',
        'Payroll',
        'Office Suite',
        'Arabic',
        'French',
        'English',
      ],
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Snapshots from Marrakech, engineering builds, and the road toward Toubkal.',
      closeLightbox: 'Close gallery viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Open to internships, engineering projects, and conversations in Marrakech or remotely.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Location',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      downloadCv: 'Download CV',
    },
    footer: {
      copyright: 'Aymen Elbachar',
      city: 'Marrakech, Morocco',
      backToTop: 'Top',
    },
  },

  fr: {
    nav: {
      about: 'À propos',
      journey: 'Parcours',
      projects: 'Projets',
      skills: 'Compétences',
      gallery: 'Galerie',
      contact: 'Contact',
    },
    controls: {
      languageLabel: 'Langue',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      skipIntro: 'Passer l’intro',
    },
    hero: {
      locationLine: 'ENSA Marrakech (CP1) · Marrakech, Maroc',
      name: 'Aymen Elbachar',
      roles: ['Élève ingénieur', 'Bâtisseur', 'Curieux par nature', 'Futur ingénieur'],
      intro:
        'Des bilans comptables aux circuits logiques et à Python. Je construis avec curiosité, rigueur et enthousiasme.',
      ctaProjects: 'Voir les projets',
      ctaCv: 'Télécharger le CV',
      photoAlt: 'Portrait d’Aymen Elbachar sous des lampes tressées illuminées à Marrakech',
      orbitChips: ['Python', 'Logique', 'ML', 'Marrakech'],
    },
    about: {
      title: 'À propos',
      sentences: [
        'J’ai quitté la comptabilité pour reprendre des études intensives et décrocher ma place au concours ENSA Marrakech 2026.',
        'J’allie la rigueur financière à la création technique en circuits numériques, Python et outils IA, avec une curiosité joyeuse.',
      ],
      traits: ['Ambitieux', 'Curieux', 'Audacieux', 'Joyeux'],
    },
    journey: {
      title: 'Parcours',
      items: [
        {
          id: 'ensa',
          title: 'Cycle Ingénieur (CP1)',
          place: 'ENSA Marrakech',
          period: '2026 – Présent',
          kind: 'education',
        },
        {
          id: 'rm-expertise',
          title: 'Aide Comptable',
          place: 'RM Expertise',
          period: '2025 – 2026',
          kind: 'experience',
        },
        {
          id: 'moriox',
          title: 'Formation en Comptabilité',
          place: 'Moriox Academy',
          period: '2024 – 2025',
          kind: 'education',
        },
        {
          id: 'al-nour',
          title: 'Formation Comptable / Assistant Contrôleur de Gestion',
          place: 'Groupe AL Nour',
          period: '2024 – 2025',
          kind: 'experience',
        },
        {
          id: 'fsjes',
          title: 'Licence en Gestion des Entreprises',
          place: 'FSJES Marrakech',
          period: '2021 – 2024',
          kind: 'education',
        },
      ],
    },
    projects: {
      title: 'Projets',
      hint: 'Cliquez sur une carte pour afficher les détails techniques.',
      expandLabel: 'Détails',
      collapseLabel: 'Fermer',
      githubLabel: 'GitHub',
      demoLabel: 'Démo',
      items: [
        {
          id: '8bit-computer',
          title: 'Ordinateur 8 Bits',
          summary: 'Prototypé en redstone dans Minecraft, puis reconstruit proprement sous Logisim.',
          expandedLines: [
            'Réalisation d’un additionneur 8 bits à propagation de retenue en chaînant 8 additionneurs complets (XOR, AND, OR).',
            'Conçu pour vérifier le calcul binaire étape par étape depuis les portes logiques.',
          ],
          tech: ['Logisim', 'Circuits Logiques', 'Additionneur 8 bits', 'Minecraft'],
          status: 'En cours',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'stock-prediction',
          title: 'Prédiction Boursière',
          summary: 'Pipeline Machine Learning en Python explorant les séries temporelles financières.',
          expandedLines: [
            'Collecte via yfinance, préparation des données avec pandas et numpy, et courbes sous matplotlib.',
            'Expérimentation de régressions et modèles neuronaux avec scikit-learn et PyTorch.',
          ],
          tech: ['Python', 'NumPy', 'Pandas', 'PyTorch', 'scikit-learn'],
          status: 'En cours · Apprentissage',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'ascii-ring',
          title: 'Anneau ASCII Rotatif',
          summary: 'Animation temps réel d’un anneau de caractères ASCII rendue en Python.',
          expandedLines: [
            'Utilise des projections trigonométriques fluides dans une boucle canevas tkinter légère.',
            'Calcule les angles de rotation et la profondeur image par image sans moteur externe.',
          ],
          tech: ['Python', 'tkinter', 'Trigonométrie'],
          status: 'Terminé',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'life-os',
          title: 'Personal Life-OS',
          summary: 'Planificateur hebdomadaire local assisté par IA avec suivi d’habitudes.',
          expandedLines: [
            'Développé avec Python, Flask et une base locale pour structurer mes semaines à l’ENSA.',
            'Co-construit avec des agents de code IA pour un suivi personnel fiable et rapide.',
          ],
          tech: ['Python', 'Flask', 'Base de données', 'Agents IA'],
          status: 'Actif',
          githubUrl: null,
          demoUrl: null,
        },
      ],
    },
    skills: {
      title: 'Compétences',
      items: [
        'Python',
        'Circuits Logisim',
        'Flask',
        'PyTorch',
        'scikit-learn',
        'NumPy & Pandas',
        'Agents IA & Prompting',
        'Tenue comptable',
        'Déclarations fiscales',
        'Rapprochements bancaires',
        'Paie',
        'Suite Office',
        'Arabe',
        'Français',
        'Anglais',
      ],
    },
    gallery: {
      title: 'Galerie',
      subtitle: 'Instants de Marrakech, projets techniques et routes vers le Toubkal.',
      closeLightbox: 'Fermer la visionneuse',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Disponible pour des stages, projets d’ingénierie et échanges à Marrakech ou à distance.',
      emailLabel: 'E-mail',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Ville',
      copyEmail: 'Copier l’e-mail',
      copiedEmail: 'Copié',
      downloadCv: 'Télécharger le CV',
    },
    footer: {
      copyright: 'Aymen Elbachar',
      city: 'Marrakech, Maroc',
      backToTop: 'Haut',
    },
  },

  ar: {
    nav: {
      about: 'نبذة',
      journey: 'المسار',
      projects: 'المشاريع',
      skills: 'المهارات',
      gallery: 'المعرض',
      contact: 'تواصل',
    },
    controls: {
      languageLabel: 'اللغة',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      skipIntro: 'تخطي المقدمة',
    },
    hero: {
      locationLine: 'ENSA مراكش (CP1) · مراكش، المغرب',
      name: 'أيمن البشار',
      roles: ['طالب هندسة', 'صانع حلول', 'شغوف بالاكتشاف', 'مهندس المستقبل'],
      intro:
        'من دفاتر المحاسبة إلى الدارات المنطقية وبرمجة بايثون. أبني الأنظمة من أساسها بفضول وشغف.',
      ctaProjects: 'استعراض المشاريع',
      ctaCv: 'تحميل السيرة الذاتية',
      photoAlt: 'صورة شخصية لأيمن البشار تحت مصابيح تقليدية مضيئة في مراكش',
      orbitChips: ['Python', 'منطق رقمي', 'ML', 'مراكش'],
    },
    about: {
      title: 'نبذة عني',
      sentences: [
        'تركت العمل في المحاسبة وعدت إلى الدراسة المكثفة لأفوز بمقعدي في مباراة ولوج ENSA مراكش سنة 2026.',
        'أجمع بين انضباط التسيير والمالية وبين البناء العملي في الدارات وبايثون وأدوات الذكاء الاصطناعي بروح متفائلة.',
      ],
      traits: ['طموح', 'فضولي', 'مُجازِف', 'شغوف'],
    },
    journey: {
      title: 'المسار',
      items: [
        {
          id: 'ensa',
          title: 'سلك المهندسين (CP1)',
          place: 'ENSA Marrakech',
          period: '2026 – الآن',
          kind: 'education',
        },
        {
          id: 'rm-expertise',
          title: 'مساعد محاسب (Aide Comptable)',
          place: 'RM Expertise',
          period: '2025 – 2026',
          kind: 'experience',
        },
        {
          id: 'moriox',
          title: 'تكوين في المحاسبة',
          place: 'Moriox Academy',
          period: '2024 – 2025',
          kind: 'education',
        },
        {
          id: 'al-nour',
          title: 'تكوين محاسبي / مساعد مراقب التسيير',
          place: 'Groupe AL Nour',
          period: '2024 – 2025',
          kind: 'experience',
        },
        {
          id: 'fsjes',
          title: 'الإجازة في تسيير المقاولات',
          place: 'FSJES Marrakech',
          period: '2021 – 2024',
          kind: 'education',
        },
      ],
    },
    projects: {
      title: 'المشاريع',
      hint: 'اضغط على أي بطاقة لعرض التفاصيل التقنية.',
      expandLabel: 'التفاصيل',
      collapseLabel: 'إغلاق',
      githubLabel: 'GitHub',
      demoLabel: 'معاينة',
      items: [
        {
          id: '8bit-computer',
          title: 'حاسوب 8-بت',
          summary: 'بدأ بمنطق الريدستون في ماينكرافت ثم أعيد بناؤه بدقة في Logisim.',
          expandedLines: [
            'تصميم جامع 8-بت متسلسل عبر ربط 8 جامعات كاملة مبنية من بوابات XOR و AND و OR.',
            'بُني للتحقق من العمليات الحسابية الثنائية خطوة بخطوة انطلاقاً من البوابات المنطقية.',
          ],
          tech: ['Logisim', 'Digital Logic', '8-Bit Adder', 'Minecraft'],
          status: 'قيد التطوير',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'stock-prediction',
          title: 'توقع أسعار الأسهم',
          summary: 'تجارب تعلم آلي ببايثون لتحليل السلاسل الزمنية المالية والتنبؤ بها.',
          expandedLines: [
            'جلب بيانات السوق عبر yfinance وتجهيزها بـ pandas و numpy مع الرسوم عبر matplotlib.',
            'اختبار نماذج الانحدار والشبكات العصبية باستخدام scikit-learn و PyTorch.',
          ],
          tech: ['Python', 'NumPy', 'Pandas', 'PyTorch', 'scikit-learn'],
          status: 'قيد التطوير والتعلم',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'ascii-ring',
          title: 'حلقة ASCII دوّارة',
          summary: 'حلقة حروف ASCII تدور في الزمن الحقيقي داخل نافذة بايثون خفيفة.',
          expandedLines: [
            'تعتمد على الإسقاط المثلثي السلس داخل حلقة رسم tkinter بالزمن الحقيقي.',
            'تحسب زوايا الدوران والعمق إطاراً بإطار دون الحاجة لمحركات رسوم ثقيلة.',
          ],
          tech: ['Python', 'tkinter', 'Trigonometry'],
          status: 'مكتمل',
          githubUrl: null,
          demoUrl: null,
        },
        {
          id: 'life-os',
          title: 'نظام Life-OS الشخصي',
          summary: 'مخطط أسبوعي محلي بمساعدة الذكاء الاصطناعي لتتبع العادات والانضباط.',
          expandedLines: [
            'مبني بـ Python و Flask وقاعدة بيانات محلية لتنظيم الدراسة في ENSA وتتبع العادات.',
            'طُوّر بالتعاون مع وكلاء البرمجة بالذكاء الاصطناعي لتجربة سريعة ومستقرة.',
          ],
          tech: ['Python', 'Flask', 'Database', 'AI Agents'],
          status: 'نشط',
          githubUrl: null,
          demoUrl: null,
        },
      ],
    },
    skills: {
      title: 'المهارات',
      items: [
        'Python',
        'دارات Logisim المنطقية',
        'Flask',
        'PyTorch',
        'scikit-learn',
        'NumPy & Pandas',
        'وكلاء AI وهندسة الأوامر',
        'مسك المحاسبة',
        'التصريحات الضريبية',
        'المطابقات البنكية',
        'تدبير الأجور',
        'حزمة Office',
        'العربية',
        'الفرنسية',
        'الإنجليزية',
      ],
    },
    gallery: {
      title: 'المعرض',
      subtitle: 'لقطات من مراكش، مشاريع البناء، والطريق نحو قمة توبقال.',
      closeLightbox: 'إغلاق العارض',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
    },
    contact: {
      title: 'تواصل معي',
      subtitle: 'متاح لفرص التدريب والمشاريع الهندسية والتواصل في مراكش أو عن بُعد.',
      emailLabel: 'البريد الإلكتروني',
      linkedinLabel: 'لينكدإن',
      locationLabel: 'المدينة',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ',
      downloadCv: 'تحميل السيرة الذاتية',
    },
    footer: {
      copyright: 'أيمن البشار',
      city: 'مراكش، المغرب',
      backToTop: 'للأعلى',
    },
  },
};
