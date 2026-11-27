/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONTENT & TRANSLATIONS (EN / FR / AR)
 * ============================================================================
 * Edit this file to update any text, projects, links, photo URL, or CV file.
 * All three languages (English, French, Arabic) live side-by-side so nothing
 * goes out of sync when you deploy to Vercel, Netlify, or GitHub Pages.
 */

import type { LanguageCode } from '../utils/portfolioHelpers';

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlight: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  expandedDetails: string;
  architectureNote: string;
  tech: string[];
  status: string;
  statusKind: 'in-progress' | 'learning' | 'completed';
  category: 'hardware' | 'ai-ml' | 'software' | 'physics';
  // Replace null with your real URL string when ready (e.g. "https://github.com/...")
  githubUrl: string | null;
  demoUrl: string | null;
  placeholderLinkLabel: string;
}

export interface SkillGroup {
  id: 'technical' | 'finance' | 'tools' | 'languages';
  title: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface DriveValue {
  title: string;
  description: string;
}

export interface PortfolioTranslation {
  languageName: string;
  nav: {
    about: string;
    education: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  controls: {
    themeToLight: string;
    themeToDark: string;
    themeLightLabel: string;
    themeDarkLabel: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    name: string;
    tagline: string;
    intro: string;
    ctaProjects: string;
    ctaCv: string;
    ctaContact: string;
    photoPlaceholderLabel: string;
    photoPlaceholderHint: string;
    circuitTitle: string;
    circuitHint: string;
    operandA: string;
    operandB: string;
    sumLabel: string;
    carryLabel: string;
    resetCircuit: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    drivesHeading: string;
    drives: DriveValue[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: EducationItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    expandLabel: string;
    collapseLabel: string;
    toolsLabel: string;
    architectureLabel: string;
    githubButton: string;
    demoButton: string;
    items: ProjectItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allTab: string;
    groups: SkillGroup[];
  };
  beyond: {
    eyebrow: string;
    title: string;
    paragraph: string;
    highlights: {
      label: string;
      detail: string;
    }[];
  };
  vision: {
    eyebrow: string;
    title: string;
    statement: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    linkedinLabel: string;
    cityLabel: string;
    copyEmail: string;
    copiedEmail: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittedNote: string;
      openMailClientAgain: string;
      validation: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageRequired: string;
      };
    };
  };
  cvModal: {
    title: string;
    placeholderNotice: string;
    downloadTextSummary: string;
    printPdf: string;
    close: string;
  };
  footer: {
    copyright: string;
    builtIn: string;
    backToTop: string;
  };
}

/**
 * Shared profile constants — edit here once to update across all languages.
 */
export const PROFILE_META = {
  fullName: 'Aymen Elbachar',
  email: 'aymanoff0@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/elbachar-aymen/',
  city: {
    en: 'Marrakech, Morocco',
    fr: 'Marrakech, Maroc',
    ar: 'مراكش، المغرب',
  },
  // Set photoUrl to "/photo.jpg" once you place your portrait in public/photo.jpg
  photoUrl: null as string | null,
  // Set cvPdfUrl to "/Aymen_Elbachar_CV.pdf" once you place your PDF in public/
  cvPdfUrl: null as string | null,
};

export const PORTFOLIO_CONTENT: Record<LanguageCode, PortfolioTranslation> = {
  en: {
    languageName: 'EN',
    nav: {
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    controls: {
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      themeLightLabel: 'Light',
      themeDarkLabel: 'Dark',
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Marrakech, Morocco · ENSA Marrakech (CP1)',
      name: 'Aymen Elbachar',
      tagline: 'Engineering student · builder · curious by nature',
      intro:
        'First-year engineering student who pivoted from accounting and business management into systems, digital logic, and Python. I enjoy figuring out how things work from the transistor level up—and building tools that keep life moving forward.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV',
      ctaContact: 'Contact me',
      photoPlaceholderLabel: '[PHOTO]',
      photoPlaceholderHint: 'Portrait placeholder — replace PROFILE_META.photoUrl when ready',
      circuitTitle: 'Interactive 8-Bit Full Adder',
      circuitHint: 'Move pointer across the logic matrix or toggle bits below to compute A + B in real time.',
      operandA: 'Input A',
      operandB: 'Input B',
      sumLabel: 'Sum (8-bit)',
      carryLabel: 'Carry Out',
      resetCircuit: 'Reset',
    },
    about: {
      eyebrow: '01. About Me',
      title: 'From ledger sheets to logic gates.',
      paragraphs: [
        'Before joining ENSA Marrakech, I studied business management and worked in accounting. Those years taught me how organizations actually run: precision under deadlines, financial discipline, and looking closely at numbers until the whole picture makes sense.',
        'Yet my curiosity kept pulling me toward engineering—building circuits, writing Python scripts, and wondering how computers compute from scratch. So I took a deliberate risk: I stepped back from accounting, went back to intensive study, and earned my place in the 2026 ENSA entrance competition.',
        'Today I am in my first year (CP1) in Marrakech, bringing a finance-trained mindset together with hands-on engineering and an unhurried, joyful curiosity for tough problems.',
      ],
      drivesHeading: 'What drives me',
      drives: [
        {
          title: 'Ambition',
          description: 'Setting demanding goals—from competitive entrance exams to building systems from scratch.',
        },
        {
          title: 'Curiosity',
          description: 'Opening the black box to understand the mechanics underneath, whether a balance sheet or an 8-bit CPU.',
        },
        {
          title: 'Risk-taking',
          description: 'Willing to leave a comfortable track in accounting to bet on engineering.',
        },
        {
          title: 'Resilience',
          description: 'Debugging stubborn circuits, long climbs, and steep learning curves without backing down.',
        },
        {
          title: 'Joy',
          description: 'Keeping a childlike sense of wonder and enthusiasm in every build.',
        },
      ],
    },
    education: {
      eyebrow: '02. Education',
      title: 'Academic path',
      items: [
        {
          id: 'ensa',
          institution: 'ENSA Marrakech',
          degree: 'Cycle Ingénieur (CP1)',
          period: '2026 – Present',
          location: 'Marrakech, Morocco',
          highlight:
            'Admitted via the 2026 ENSA entrance competition. Core foundations in mathematics, mechanics, physics, and computer engineering.',
        },
        {
          id: 'moriox',
          institution: 'Moriox Academy',
          degree: 'Accounting Training',
          period: '2024 – 2025',
          location: 'Marrakech, Morocco',
          highlight:
            'Practical professional training in Moroccan accounting workflows, tax compliance, and financial reporting.',
        },
        {
          id: 'fsjes',
          institution: 'FSJES Marrakech',
          degree: 'Licence en Gestion des Entreprises',
          period: '2021 – 2024',
          location: 'Marrakech, Morocco',
          highlight:
            'Undergraduate degree in Business Management covering corporate finance, management control, economics, and accounting.',
        },
      ],
    },
    experience: {
      eyebrow: '03. Experience',
      title: 'Professional background',
      items: [
        {
          id: 'rm-expertise',
          role: 'Aide Comptable',
          company: 'RM Expertise',
          period: '2025 – 2026',
          location: 'Marrakech, Morocco',
          bullets: [
            'Recorded daily bookkeeping entries across client journals with strict attention to supporting documentation.',
            'Prepared periodic tax filings and assisted with recurring fiscal compliance deadlines.',
            'Performed bank reconciliations and helped verify payroll calculations and social declarations.',
          ],
        },
        {
          id: 'al-nour',
          role: 'Accounting Training / Assistant Contrôleur de Gestion',
          company: 'Groupe AL Nour',
          period: '2024 – 2025',
          location: 'Marrakech, Morocco',
          bullets: [
            'Assisted with day-to-day bookkeeping entries and structured account tracking for management review.',
            'Supported bank reconciliation checks and verified ledger consistency across monthly closings.',
            'Contributed to tax filing preparation and payroll verification alongside management control tasks.',
          ],
        },
      ],
    },
    projects: {
      eyebrow: '04. Selected Projects',
      title: 'Things I build and explore',
      subtitle: 'Click any project card to expand technical details, tools, and repository placeholders.',
      expandLabel: 'Expand details',
      collapseLabel: 'Collapse details',
      toolsLabel: 'Tech & Tools',
      architectureLabel: 'Notes & Architecture',
      githubButton: 'GitHub [Placeholder]',
      demoButton: 'Live Demo [Placeholder]',
      items: [
        {
          id: '8bit-computer',
          title: '8-Bit Computer',
          shortDescription:
            'A ground-up computer architecture build—prototyped first with redstone logic in Minecraft, then re-engineered cleanly in Logisim.',
          expandedDetails:
            'Started by wiring basic logic gates in Minecraft to internalize binary computation, then transitioned to Logisim for cleaner schematic verification. Includes an 8-bit ripple-carry adder constructed from 8 chained full adders.',
          architectureNote: '8 chained Full Adders (XOR, AND, OR) · Binary arithmetic data path',
          tech: ['Logisim', 'Digital Logic', '8-Bit Adder', 'Minecraft Redstone'],
          status: 'In progress',
          statusKind: 'in-progress',
          category: 'hardware',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[ADD: GitHub / Logisim file link]',
        },
        {
          id: 'stock-prediction',
          title: 'Stock Price Prediction',
          shortDescription:
            'Applied Python machine learning experiments exploring financial time-series data, feature preparation, and predictive modeling.',
          expandedDetails:
            'Pulls market series with yfinance, cleans and structures datasets in pandas and numpy, visualizes trends with matplotlib, and tests baseline regressions and neural models using scikit-learn and PyTorch.',
          architectureNote: 'Data ingestion -> Feature engineering -> Baseline & PyTorch experiments',
          tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'yfinance', 'PyTorch', 'scikit-learn'],
          status: 'In progress · Learning',
          statusKind: 'learning',
          category: 'ai-ml',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[ADD: GitHub / Notebook link]',
        },
        {
          id: 'ascii-ring',
          title: 'Spinning ASCII Ring Animation',
          shortDescription:
            'A real-time rotating ring of ASCII characters rendered smoothly in a lightweight Python desktop window.',
          expandedDetails:
            'Built with Python and tkinter to explore 2D/3D rotational math, trigonometric projection, and frame-by-frame character rendering without heavy graphics engines.',
          architectureNote: 'Trigonometric projection loop · Real-time tkinter canvas',
          tech: ['Python', 'tkinter', 'Trigonometry'],
          status: 'Completed',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[ADD: GitHub / Video demo link]',
        },
        {
          id: 'life-os',
          title: 'Personal Life-OS',
          shortDescription:
            'An AI-assisted local weekly planner, habit tracker, and accountability system built to keep study and engineering work structured.',
          expandedDetails:
            'Designed around my actual weekly routine at ENSA: schedules priorities, logs daily habits, and keeps an honest accountability record using a Python/Flask backend and local database, developed in collaboration with AI coding agents.',
          architectureNote: 'Python / Flask backend · Local database · AI-agent co-development',
          tech: ['Python', 'Flask', 'Database', 'AI Coding Agents'],
          status: 'Active personal system',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[ADD: GitHub / Demo link]',
        },
        {
          id: 'ensa-labs',
          title: 'ENSA Mechanics Lab Reports',
          shortDescription:
            'Experimental physics and mechanics reports covering free fall and Maxwell’s wheel with structured data analysis and uncertainty discussion.',
          expandedDetails:
            'Documented laboratory measurements, plotted experimental curves against theoretical mechanics equations, and analyzed sources of systematic and random measurement error.',
          architectureNote: 'Free fall kinematics · Maxwell’s wheel inertia · Error propagation',
          tech: ['Mechanics', 'Data Analysis', 'Error Discussion'],
          status: 'Academic coursework',
          statusKind: 'completed',
          category: 'physics',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[ADD: PDF / Report link]',
        },
      ],
    },
    skills: {
      eyebrow: '05. Skills',
      title: 'Capabilities across code, circuits & finance',
      subtitle: 'Filter by domain or inspect the full capability matrix.',
      allTab: 'All domains',
      groups: [
        {
          id: 'technical',
          title: 'Technical & Engineering',
          subtitle: 'Software, logic design, and applied AI workflows',
          items: [
            { name: 'Python', context: 'Scripting, data pipelines, tkinter & Flask apps' },
            { name: 'Logic Circuits (Logisim)', context: 'Boolean gates, full adders, 8-bit data paths' },
            { name: 'Flask', context: 'Local web systems and database-backed tools' },
            { name: 'ML Basics (PyTorch, scikit-learn)', context: 'Time-series experiments with NumPy & Pandas' },
            { name: 'AI Agents & Prompt Engineering', context: 'Co-building structured software with coding agents' },
          ],
        },
        {
          id: 'finance',
          title: 'Accounting & Finance',
          subtitle: 'Operational rigor from real-world practice',
          items: [
            { name: 'Bookkeeping', context: 'Journal entries, ledger organization, supporting docs' },
            { name: 'Tax Declarations', context: 'Periodic fiscal preparation & compliance' },
            { name: 'Bank Reconciliations', context: 'Cashbook verification and closing accuracy' },
            { name: 'Payroll', context: 'Salary calculations and social declaration checks' },
          ],
        },
        {
          id: 'tools',
          title: 'Tools',
          subtitle: 'Everyday productivity & analysis',
          items: [
            { name: 'Office Suite', context: 'Spreadsheets, structured reports, financial tables' },
          ],
        },
        {
          id: 'languages',
          title: 'Languages',
          subtitle: 'Multilingual collaboration',
          items: [
            { name: 'Arabic', context: 'Native fluency' },
            { name: 'French', context: 'Academic & professional fluency' },
            { name: 'English', context: 'Technical reading, writing & collaboration' },
          ],
        },
      ],
    },
    beyond: {
      eyebrow: '06. Beyond Work',
      title: 'Long roads, heavy sets, and high peaks.',
      paragraph:
        'When I step away from schematics and code, I look for movement and fresh air. I train regularly at the gym, love getting out on a bicycle—including a 60+ km ride that reminded me how far steady pacing takes you—and I am currently preparing to climb Jbel Toubkal. Pushing through long climbs outdoors feels a lot like debugging a stubborn circuit: stay patient, keep smiling, and keep moving upward.',
      highlights: [
        { label: 'Cycling', detail: '60+ km endurance ride completed' },
        { label: 'Strength & Sport', detail: 'Consistent gym training' },
        { label: 'Next Summit', detail: 'Preparing to climb Jbel Toubkal' },
      ],
    },
    vision: {
      eyebrow: '07. Goals & Vision',
      title: 'Where I am heading',
      statement:
        'I am building toward becoming an engineer who bridges technical depth with real-world business clarity—designing useful software, intelligent tools, and resilient systems that solve concrete problems. Over time, I want to grow into technical leadership where curiosity, discipline, and teamwork turn ambitious ideas into dependable reality.',
    },
    contact: {
      eyebrow: '08. Contact',
      title: 'Let’s connect',
      subtitle:
        'Open to conversations with recruiters, internship supervisors, professors, and fellow builders.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      cityLabel: 'Location',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      form: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Nadia Mansouri',
        emailLabel: 'Your email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Internship opportunity / Project question',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        submitButton: 'Open in email app',
        submittedNote:
          'Your email app should open with a pre-filled draft to aymanoff0@gmail.com. If nothing opened, use the direct link below:',
        openMailClientAgain: 'Open email draft',
        validation: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Please enter a subject.',
          messageRequired: 'Please write a short message.',
        },
      },
    },
    cvModal: {
      title: 'Curriculum Vitae — Aymen Elbachar',
      placeholderNotice:
        '[CV PDF PLACEHOLDER] Drop your PDF file at public/Aymen_Elbachar_CV.pdf and set PROFILE_META.cvPdfUrl in src/data/portfolioData.ts. Meanwhile, you can print this summary as PDF or download the Markdown copy.',
      downloadTextSummary: 'Download summary (.md)',
      printPdf: 'Print / Save PDF',
      close: 'Close',
    },
    footer: {
      copyright: 'Aymen Elbachar',
      builtIn: 'Marrakech, Morocco',
      backToTop: 'Back to top',
    },
  },

  fr: {
    languageName: 'FR',
    nav: {
      about: 'À propos',
      education: 'Formation',
      experience: 'Expérience',
      projects: 'Projets',
      skills: 'Compétences',
      contact: 'Contact',
    },
    controls: {
      themeToLight: 'Passer en mode clair',
      themeToDark: 'Passer en mode sombre',
      themeLightLabel: 'Clair',
      themeDarkLabel: 'Sombre',
      languageLabel: 'Langue',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      kicker: 'Marrakech, Maroc · ENSA Marrakech (CP1)',
      name: 'Aymen Elbachar',
      tagline: 'Élève ingénieur · bâtisseur · curieux par nature',
      intro:
        'Étudiant en première année à l’ENSA Marrakech, passé de la gestion et de la comptabilité à l’ingénierie, aux circuits logiques et à Python. J’aime comprendre les systèmes de la porte logique jusqu’au logiciel et construire des outils concrets.',
      ctaProjects: 'Voir les projets',
      ctaCv: 'Télécharger le CV',
      ctaContact: 'Me contacter',
      photoPlaceholderLabel: '[PHOTO]',
      photoPlaceholderHint: 'Emplacement portrait — remplacez PROFILE_META.photoUrl',
      circuitTitle: 'Additionneur Complet 8 Bits Interactif',
      circuitHint: 'Déplacez le curseur sur la matrice logique ou cliquez sur les bits pour calculer A + B en direct.',
      operandA: 'Entrée A',
      operandB: 'Entrée B',
      sumLabel: 'Somme (8 bits)',
      carryLabel: 'Retenue',
      resetCircuit: 'Réinitialiser',
    },
    about: {
      eyebrow: '01. À propos',
      title: 'Des journaux comptables aux portes logiques.',
      paragraphs: [
        'Avant d’intégrer l’ENSA Marrakech, j’ai étudié la gestion des entreprises et travaillé en comptabilité. Cette expérience m’a appris la rigueur opérationnelle, la précision sous contrainte et la lecture attentive des chiffres.',
        'Mais ma curiosité me ramenait sans cesse vers la technique : concevoir des circuits, coder en Python et comprendre comment un ordinateur calcule réellement. J’ai donc pris un risque réfléchi : quitter la comptabilité, reprendre mes études et réussir le concours d’accès à l’ENSA en 2026.',
        'Aujourd’hui en première année (CP1) à Marrakech, j’allie cet esprit structuré par la finance à une pratique concrète de l’ingénierie et une curiosité joyeuse face aux défis.',
      ],
      drivesHeading: 'Ce qui m’anime',
      drives: [
        {
          title: 'Ambition',
          description: 'Viser haut : des concours exigeants aux systèmes construits de zéro.',
        },
        {
          title: 'Curiosité',
          description: 'Ouvrir la boîte noire pour comprendre le mécanisme réel, bilan financier ou processeur 8 bits.',
        },
        {
          title: 'Prise de risque',
          description: 'Oser quitter une voie tracée en comptabilité pour parier sur l’ingénierie.',
        },
        {
          title: 'Résilience',
          description: 'Persévérer face aux circuits complexes, aux longues montées et aux apprentissages exigeants.',
        },
        {
          title: 'Joie',
          description: 'Garder un enthousiasme intact et le plaisir de découvrir dans chaque projet.',
        },
      ],
    },
    education: {
      eyebrow: '02. Formation',
      title: 'Parcours académique',
      items: [
        {
          id: 'ensa',
          institution: 'ENSA Marrakech',
          degree: 'Cycle Ingénieur (CP1)',
          period: '2026 – Présent',
          location: 'Marrakech, Maroc',
          highlight:
            'Admis via le concours ENSA 2026. Socle scientifique en mathématiques, mécanique, physique et informatique.',
        },
        {
          id: 'moriox',
          institution: 'Moriox Academy',
          degree: 'Formation en Comptabilité',
          period: '2024 – 2025',
          location: 'Marrakech, Maroc',
          highlight:
            'Formation pratique aux écritures comptables, déclarations fiscales et suivi financier au Maroc.',
        },
        {
          id: 'fsjes',
          institution: 'FSJES Marrakech',
          degree: 'Licence en Gestion des Entreprises',
          period: '2021 – 2024',
          location: 'Marrakech, Maroc',
          highlight:
            'Formation universitaire en gestion, finance d’entreprise, contrôle de gestion, économie et comptabilité.',
        },
      ],
    },
    experience: {
      eyebrow: '03. Expérience',
      title: 'Parcours professionnel',
      items: [
        {
          id: 'rm-expertise',
          role: 'Aide Comptable',
          company: 'RM Expertise',
          period: '2025 – 2026',
          location: 'Marrakech, Maroc',
          bullets: [
            'Saisie des écritures comptables courantes et classement rigoureux des pièces justificatives.',
            'Préparation des déclarations fiscales périodiques dans le respect des échéances.',
            'Réalisation des rapprochements bancaires et contrôle des éléments de paie.',
          ],
        },
        {
          id: 'al-nour',
          role: 'Formation Comptable / Assistant Contrôleur de Gestion',
          company: 'Groupe AL Nour',
          period: '2024 – 2025',
          location: 'Marrakech, Maroc',
          bullets: [
            'Appui à la tenue des écritures comptables et au suivi des comptes pour le pilotage.',
            'Participation aux rapprochements bancaires et à la vérification de la cohérence des journaux.',
            'Contribution à la préparation des déclarations fiscales et au contrôle de la paie.',
          ],
        },
      ],
    },
    projects: {
      eyebrow: '04. Projets',
      title: 'Réalisations et explorations',
      subtitle: 'Cliquez sur une carte pour afficher l’architecture, les outils et les emplacements de liens.',
      expandLabel: 'Voir les détails',
      collapseLabel: 'Réduire',
      toolsLabel: 'Outils & Technologies',
      architectureLabel: 'Architecture & Notes',
      githubButton: 'GitHub [À ajouter]',
      demoButton: 'Démo [À ajouter]',
      items: [
        {
          id: '8bit-computer',
          title: 'Ordinateur 8 Bits',
          shortDescription:
            'Architecture conçue de zéro : d’abord prototypée en redstone dans Minecraft, puis reconstruite proprement sous Logisim.',
          expandedDetails:
            'Première exploration des portes logiques dans Minecraft pour maîtriser le calcul binaire, suivie d’une implémentation structurée sous Logisim avec un additionneur 8 bits formé de 8 additionneurs complets en cascade.',
          architectureNote: '8 additionneurs complets chaînés (XOR, AND, OR) · Chemin de données binaire',
          tech: ['Logisim', 'Circuits Logiques', 'Additionneur 8 bits', 'Minecraft Redstone'],
          status: 'En cours',
          statusKind: 'in-progress',
          category: 'hardware',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[AJOUTER : Lien GitHub / fichier Logisim]',
        },
        {
          id: 'stock-prediction',
          title: 'Prédiction Boursière (Python)',
          shortDescription:
            'Projet d’apprentissage en Machine Learning explorant les séries temporelles financières et la modélisation prédictive.',
          expandedDetails:
            'Extraction de données via yfinance, préparation avec pandas et numpy, visualisation sous matplotlib et expérimentation de modèles avec scikit-learn et PyTorch.',
          architectureNote: 'Collecte -> Préparation des variables -> Modèles scikit-learn & PyTorch',
          tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'yfinance', 'PyTorch', 'scikit-learn'],
          status: 'En cours · Apprentissage',
          statusKind: 'learning',
          category: 'ai-ml',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[AJOUTER : Lien GitHub / Notebook]',
        },
        {
          id: 'ascii-ring',
          title: 'Animation Anneau ASCII Rotatif',
          shortDescription:
            'Un anneau rotatif de caractères ASCII affiché en temps réel dans une fenêtre Python légère.',
          expandedDetails:
            'Développé en Python avec tkinter pour mettre en pratique les projections trigonométriques et le rendu texte fluide image par image.',
          architectureNote: 'Boucle trigonométrique · Canevas tkinter temps réel',
          tech: ['Python', 'tkinter', 'Trigonométrie'],
          status: 'Terminé',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[AJOUTER : Lien GitHub / Démo vidéo]',
        },
        {
          id: 'life-os',
          title: 'Personal Life-OS (Planificateur IA)',
          shortDescription:
            'Système local (Python/Flask + base de données) qui planifie ma semaine, suit mes habitudes et renforce ma discipline, conçu avec des agents IA.',
          expandedDetails:
            'Pensé pour mon rythme à l’ENSA : organisation hebdomadaire, suivi quotidien des habitudes et historique de progression via Flask et une base de données locale, co-développé avec des agents de code IA.',
          architectureNote: 'Backend Python / Flask · Base locale · Co-développement par agents IA',
          tech: ['Python', 'Flask', 'Base de données', 'Agents IA'],
          status: 'Système actif',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[AJOUTER : Lien GitHub / Démo]',
        },
        {
          id: 'ensa-labs',
          title: 'Comptes-rendus TP Mécanique ENSA',
          shortDescription:
            'Rapports de travaux pratiques (chute libre, roue de Maxwell) avec analyse de données et étude rigoureuse des incertitudes.',
          expandedDetails:
            'Exploitation des mesures expérimentales, comparaison avec les lois théoriques de la mécanique et discussion détaillée des erreurs de mesure.',
          architectureNote: 'Cinématique de chute libre · Inertie roue de Maxwell · Calcul d’incertitudes',
          tech: ['Mécanique', 'Analyse de données', 'Calcul d’erreurs'],
          status: 'Travaux académiques',
          statusKind: 'completed',
          category: 'physics',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[AJOUTER : Lien PDF / Rapport]',
        },
      ],
    },
    skills: {
      eyebrow: '05. Compétences',
      title: 'Savoir-faire technique, finance et langues',
      subtitle: 'Filtrez par domaine ou consultez l’ensemble des compétences.',
      allTab: 'Tous les domaines',
      groups: [
        {
          id: 'technical',
          title: 'Technique & Ingénierie',
          subtitle: 'Développement, logique numérique et outils IA',
          items: [
            { name: 'Python', context: 'Scripts, traitement de données, applications tkinter & Flask' },
            { name: 'Circuits logiques (Logisim)', context: 'Portes logiques, additionneurs complets, architecture 8 bits' },
            { name: 'Flask', context: 'Applications web locales et persistance en base de données' },
            { name: 'Bases en ML (PyTorch, scikit-learn)', context: 'Expérimentations sur séries temporelles avec NumPy & Pandas' },
            { name: 'Agents IA & Prompt Engineering', context: 'Conception logicielle assistée par agents de codage' },
          ],
        },
        {
          id: 'finance',
          title: 'Comptabilité & Finance',
          subtitle: 'Rigueur issue du terrain professionnel',
          items: [
            { name: 'Tenue comptable', context: 'Saisie des écritures, classement et suivi des journaux' },
            { name: 'Déclarations fiscales', context: 'Préparation périodique et respect des échéances' },
            { name: 'Rapprochements bancaires', context: 'Contrôle de trésorerie et cohérence des soldes' },
            { name: 'Paie', context: 'Vérification des bulletins et charges associées' },
          ],
        },
        {
          id: 'tools',
          title: 'Outils',
          subtitle: 'Bureautique et analyse',
          items: [
            { name: 'Suite Office', context: 'Tableurs avancés, rapports structurés et suivi financier' },
          ],
        },
        {
          id: 'languages',
          title: 'Langues',
          subtitle: 'Communication multilingue',
          items: [
            { name: 'Arabe', context: 'Langue maternelle' },
            { name: 'Français', context: 'Maîtrise académique et professionnelle' },
            { name: 'Anglais', context: 'Lecture technique, rédaction et collaboration' },
          ],
        },
      ],
    },
    beyond: {
      eyebrow: '06. Hors des cours',
      title: 'Longues routes, sport et sommets.',
      paragraph:
        'En dehors des schémas et du code, j’ai besoin de mouvement et de grand air. Je m’entraîne régulièrement à la salle, j’adore le vélo — avec notamment une sortie de plus de 60 km qui m’a appris la valeur du rythme régulier — et je me prépare à gravir le Jbel Toubkal. Une longue ascension ressemble beaucoup au débogage d’un circuit : patience, sourire et progression constante.',
      highlights: [
        { label: 'Cyclisme', detail: 'Sortie endurance de 60+ km réalisée' },
        { label: 'Sport', detail: 'Entraînement régulier en salle' },
        { label: 'Prochain sommet', detail: 'Préparation pour l’ascension du Toubkal' },
      ],
    },
    vision: {
      eyebrow: '07. Objectifs & Vision',
      title: 'Cap sur la suite',
      statement:
        'Je veux devenir un ingénieur capable de relier la profondeur technique à une vraie compréhension des enjeux économiques, afin de concevoir des systèmes utiles et fiables. À terme, j’ambitionne d’évoluer vers des responsabilités techniques et de leadership où curiosité, rigueur et esprit d’équipe transforment les idées ambitieuses en réalisations durables.',
    },
    contact: {
      eyebrow: '08. Contact',
      title: 'Échangeons',
      subtitle:
        'Disponible pour échanger avec des recruteurs, encadrants de stage, professeurs et passionnés de construction technique.',
      emailLabel: 'E-mail',
      linkedinLabel: 'LinkedIn',
      cityLabel: 'Ville',
      copyEmail: 'Copier',
      copiedEmail: 'Copié !',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Ex. Nadia Mansouri',
        emailLabel: 'Votre e-mail',
        emailPlaceholder: 'vous@exemple.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'Stage / Projet / Échange',
        messageLabel: 'Message',
        messagePlaceholder: 'Écrivez votre message ici...',
        submitButton: 'Ouvrir dans la messagerie',
        submittedNote:
          'Votre messagerie devrait s’ouvrir avec un brouillon prêt pour aymanoff0@gmail.com. Sinon, utilisez le lien direct ci-dessous :',
        openMailClientAgain: 'Ouvrir le brouillon',
        validation: {
          nameRequired: 'Veuillez saisir votre nom.',
          emailRequired: 'Veuillez saisir votre adresse e-mail.',
          emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
          subjectRequired: 'Veuillez saisir un objet.',
          messageRequired: 'Veuillez rédiger un message.',
        },
      },
    },
    cvModal: {
      title: 'Curriculum Vitae — Aymen Elbachar',
      placeholderNotice:
        '[EMPLACEMENT CV PDF] Déposez votre fichier PDF dans public/Aymen_Elbachar_CV.pdf et renseignez PROFILE_META.cvPdfUrl dans src/data/portfolioData.ts. En attendant, vous pouvez imprimer ce résumé en PDF ou télécharger le format Markdown.',
      downloadTextSummary: 'Télécharger le résumé (.md)',
      printPdf: 'Imprimer / Enregistrer en PDF',
      close: 'Fermer',
    },
    footer: {
      copyright: 'Aymen Elbachar',
      builtIn: 'Marrakech, Maroc',
      backToTop: 'Haut de page',
    },
  },

  ar: {
    languageName: 'AR',
    nav: {
      about: 'نبذة عني',
      education: 'التعليم',
      experience: 'الخبرة',
      projects: 'المشاريع',
      skills: 'المهارات',
      contact: 'تواصل',
    },
    controls: {
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeToDark: 'التبديل إلى الوضع الداكن',
      themeLightLabel: 'فاتح',
      themeDarkLabel: 'داكن',
      languageLabel: 'اللغة',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      kicker: 'مراكش، المغرب · المدرسة الوطنية للعلوم التطبيقية بمراكش (CP1)',
      name: 'أيمن البشار',
      tagline: 'طالب هندسة · صانع حلول · شغوف بالاكتشاف',
      intro:
        'طالب هندسة في السنة الأولى بالمدرسة الوطنية للعلوم التطبيقية بمراكش. انتقلت من مجال التسيير والمحاسبة إلى عالم الأنظمة الرقمية والبرمجة ببايثون، لأجمع بين الانضباط المالي وحب البناء التقني.',
      ctaProjects: 'استعراض المشاريع',
      ctaCv: 'تحميل السيرة الذاتية',
      ctaContact: 'تواصل معي',
      photoPlaceholderLabel: '[الصورة]',
      photoPlaceholderHint: 'مكان مخصص للصورة — أضف رابط صورتك في PROFILE_META.photoUrl',
      circuitTitle: 'جامع منطقي تفاعلي 8-بت',
      circuitHint: 'حرّك المؤشر فوق الشبكة المنطقية أو بدّل البتات لحساب A + B مباشرة.',
      operandA: 'المدخل A',
      operandB: 'المدخل B',
      sumLabel: 'المجموع (8-بت)',
      carryLabel: 'الحمل (Carry)',
      resetCircuit: 'إعادة ضبط',
    },
    about: {
      eyebrow: '01. نبذة عني',
      title: 'من دفاتر المحاسبة إلى البوابات المنطقية.',
      paragraphs: [
        'قبل التحاقي بالمدرسة الوطنية للعلوم التطبيقية بمراكش، درست تسيير المقاولات وعملت في مجال المحاسبة. علمتني تلك التجربة الدقة تحت الضغط، الانضباط المهني، وقراءة الأرقام بعين فاحصة.',
        'لكن فضولي كان يشدني باستمرار نحو الهندسة: بناء الدارات المنطقية، كتابة سكربتات بايثون، وفهم كيف تفكر الحواسيب من الصفر. لذلك خضت مخاطرة واعية، وتركت المحاسبة لأعود إلى الدراسة المكثفة وأنجح في مباراة ولوج ENSA سنة 2026.',
        'اليوم أنا في سنتي الأولى (CP1) بمراكش، أجمع بين عقلية التسيير والمالية وشغف الهندسة وبناء المشاريع بروح متفائلة ومثابرة.',
      ],
      drivesHeading: 'ما يحفزني',
      drives: [
        {
          title: 'الطموح',
          description: 'رسم أهداف كبيرة والعمل عليها بجد، من المباريات الانتقائية إلى بناء الأنظمة.',
        },
        {
          title: 'الفضول',
          description: 'فهم جوهر الأشياء من الداخل، سواء في القوائم المالية أو معمارية الحاسوب.',
        },
        {
          title: 'المجازفة المحسوبة',
          description: 'القدرة على تغيير المسار والرهان على شغف الهندسة والتعلم المستمر.',
        },
        {
          title: 'الصمود',
          description: 'عدم الاستسلام أمام الأعطال التقنية أو المسارات الطويلة والصعبة.',
        },
        {
          title: 'الشغف والبهجة',
          description: 'الحفاظ على روح الاكتشاف والحماس في كل تجربة وبناء جديد.',
        },
      ],
    },
    education: {
      eyebrow: '02. المسار الدراسي',
      title: 'التكوين الأكاديمي',
      items: [
        {
          id: 'ensa',
          institution: 'ENSA Marrakech',
          degree: 'سلك المهندسين (السنة التحضيرية CP1)',
          period: '2026 – الآن',
          location: 'مراكش، المغرب',
          highlight:
            'الالتحاق بعد النجاح في مباراة ولوج المدرسة الوطنية للعلوم التطبيقية 2026. تكوين أساسي في الرياضيات، الميكانيك، الفيزياء وهندسة الحاسوب.',
        },
        {
          id: 'moriox',
          institution: 'Moriox Academy',
          degree: 'تكوين تطبيقي في المحاسبة',
          period: '2024 – 2025',
          location: 'مراكش، المغرب',
          highlight:
            'تكوين عملي في القيد المحاسبي، التصريحات الضريبية، وإعداد التقارير المالية.',
        },
        {
          id: 'fsjes',
          institution: 'FSJES Marrakech',
          degree: 'الإجازة في تسيير المقاولات',
          period: '2021 – 2024',
          location: 'مراكش، المغرب',
          highlight:
            'تكوين جامعي في إدارة الأعمال، المالية، مراقبة التسيير، الاقتصاد والمحاسبة.',
        },
      ],
    },
    experience: {
      eyebrow: '03. الخبرة المهنية',
      title: 'التجربة العملية',
      items: [
        {
          id: 'rm-expertise',
          role: 'مساعد محاسب (Aide Comptable)',
          company: 'RM Expertise',
          period: '2025 – 2026',
          location: 'مراكش، المغرب',
          bullets: [
            'تسجيل القيود المحاسبية اليومية ومراجعة الوثائق الثبوتية بدقة.',
            'المساهمة في إعداد التصريحات الضريبية الدورية واحترام الآجال القانونية.',
            'إنجاز المطابقات البنكية والمساعدة في مراجعة حسابات الأجور.',
          ],
        },
        {
          id: 'al-nour',
          role: 'تكوين محاسبي / مساعد مراقب التسيير',
          company: 'Groupe AL Nour',
          period: '2024 – 2025',
          location: 'مراكش، المغرب',
          bullets: [
            'المساعدة في مسك القيود المحاسبية وتتبع الحسابات لدعم قرارات التسيير.',
            'المشاركة في المطابقات البنكية والتحقق من توازن الدفاتر الشهرية.',
            'دعم إعداد التصريحات الضريبية ومراقبة ملفات الأجور.',
          ],
        },
      ],
    },
    projects: {
      eyebrow: '04. المشاريع',
      title: 'مشاريع وتجارب تقنية',
      subtitle: 'اضغط على أي بطاقة لعرض التفاصيل التقنية والأدوات وروابط المشروع.',
      expandLabel: 'عرض التفاصيل',
      collapseLabel: 'إخفاء التفاصيل',
      toolsLabel: 'الأدوات والتقنيات',
      architectureLabel: 'البنية والملاحظات',
      githubButton: 'GitHub [مساحة رابط]',
      demoButton: 'معاينة [مساحة رابط]',
      items: [
        {
          id: '8bit-computer',
          title: 'حاسوب 8-بت (8-Bit Computer)',
          shortDescription:
            'تصميم معمارية حاسوب من الصفر: البداية بمنطق الريدستون في ماينكرافت ثم إعادة البناء بشكل هندسي في Logisim.',
          expandedDetails:
            'انطلقت الفكرة ببناء البوابات المنطقية الأساسية في ماينكرافت لفهم الحساب الثنائي، ثم انتقلت إلى Logisim لتصميم دارات أوضح تشمل جامعاً من 8 بت مبنياً من 8 جامعات كاملة (Full Adders) متسلسلة.',
          architectureNote: '8 جامعات كاملة متسلسلة (XOR, AND, OR) · مسار معطيات ثنائي',
          tech: ['Logisim', 'Digital Logic', '8-Bit Adder', 'Minecraft Redstone'],
          status: 'قيد التطوير',
          statusKind: 'in-progress',
          category: 'hardware',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[أضف رابط GitHub أو ملف Logisim]',
        },
        {
          id: 'stock-prediction',
          title: 'توقع أسعار الأسهم (Python)',
          shortDescription:
            'مشروع تعلم آلي ببايثون لاستكشاف السلاسل الزمنية المالية وتحليل البيانات وبناء نماذج التنبؤ.',
          expandedDetails:
            'جلب بيانات السوق عبر yfinance، تنظيفها ومعالجتها باستخدام pandas و numpy، رسم المؤشرات بـ matplotlib، وتجربة نماذج تنبؤ عبر scikit-learn و PyTorch.',
          architectureNote: 'جلب البيانات -> تجهيز الخصائص -> نماذج scikit-learn و PyTorch',
          tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'yfinance', 'PyTorch', 'scikit-learn'],
          status: 'قيد التطوير والتعلم',
          statusKind: 'learning',
          category: 'ai-ml',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[أضف رابط GitHub أو Notebook]',
        },
        {
          id: 'ascii-ring',
          title: 'حلقة ASCII دوّارة (Animation)',
          shortDescription:
            'رسوم متحركة لحلقة من حروف ASCII تدور في الزمن الحقيقي داخل نافذة بايثون خفيفة.',
          expandedDetails:
            'مشروع مبني بـ Python و tkinter لتطبيق حسابات الدوران والمثلثات والرسم المباشر إطاراً بإطار دون محركات ثقيلة.',
          architectureNote: 'حسابات مثلثية · لوحة رسم tkinter بالزمن الحقيقي',
          tech: ['Python', 'tkinter', 'Trigonometry'],
          status: 'مكتمل',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[أضف رابط GitHub أو فيديو]',
        },
        {
          id: 'life-os',
          title: 'نظام Life-OS الشخصي',
          shortDescription:
            'نظام محلي بمساعدة الذكاء الاصطناعي (Python/Flask + قاعدة بيانات) لتنظيم الأسبوع وتتبع العادات والالتزام بالأهداف.',
          expandedDetails:
            'مصمم خصيصاً لوتيرة الدراسة في ENSA: يخطط للأسبوع، يتتبع العادات اليومية، ويوفر متابعة ذاتية دقيقة عبر خادم Flask وقاعدة بيانات محلية، بمشاركة وكلاء البرمجة بالذكاء الاصطناعي.',
          architectureNote: 'خادم Python / Flask · قاعدة بيانات محلية · تطوير مشترك مع وكلاء AI',
          tech: ['Python', 'Flask', 'Database', 'AI Coding Agents'],
          status: 'نظام نشط',
          statusKind: 'completed',
          category: 'software',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[أضف رابط GitHub أو المعاينة]',
        },
        {
          id: 'ensa-labs',
          title: 'تقارير مختبر الميكانيك (ENSA)',
          shortDescription:
            'تقارير تجارب الفيزياء والميكانيك (السقوط الحر وعجلة ماكسويل) مع تحليل البيانات ومناقشة هامش الخطأ.',
          expandedDetails:
            'توثيق القياسات المخبرية، مقارنة المنحنيات التجريبية بالمعادلات النظرية، وتحليل مصادر الارتياب والخطأ التجريبي.',
          architectureNote: 'حركية السقوط الحر · عزم القصور في عجلة ماكسويل · حساب الارتياب',
          tech: ['Mechanics', 'Data Analysis', 'Error Discussion'],
          status: 'أعمال أكاديمية',
          statusKind: 'completed',
          category: 'physics',
          githubUrl: null,
          demoUrl: null,
          placeholderLinkLabel: '[أضف رابط PDF أو التقرير]',
        },
      ],
    },
    skills: {
      eyebrow: '05. المهارات',
      title: 'مجموعة المهارات التقنية والمالية واللغوية',
      subtitle: 'اختر مجالاً لتصفيته أو استعرض جميع القدرات.',
      allTab: 'جميع المجالات',
      groups: [
        {
          id: 'technical',
          title: 'التقنية والهندسة',
          subtitle: 'البرمجة، الدارات المنطقية، وأدوات الذكاء الاصطناعي',
          items: [
            { name: 'Python', context: 'السكربتات، معالجة البيانات، تطبيقات tkinter و Flask' },
            { name: 'الدارات المنطقية (Logisim)', context: 'البوابات المنطقية، الجامعات الكاملة، معمارية 8-بت' },
            { name: 'Flask', context: 'تطبيقات ويب محلية مرتبطة بقواعد البيانات' },
            { name: 'أساسيات تعلم الآلة (PyTorch, scikit-learn)', context: 'تجارب السلاسل الزمنية مع NumPy و Pandas' },
            { name: 'وكلاء الذكاء الاصطناعي وهندسة الأوامر', context: 'تطوير أنظمة برمجية بالتعاون مع وكلاء AI' },
          ],
        },
        {
          id: 'finance',
          title: 'المحاسبة والمالية',
          subtitle: 'خبرة عملية من الميدان المهني',
          items: [
            { name: 'مسك المحاسبة', context: 'تسجيل القيود وتنظيم الدفاتر والوثائق' },
            { name: 'التصريحات الضريبية', context: 'إعداد التصريحات الدورية ومتابعة الآجال' },
            { name: 'المطابقات البنكية', context: 'تدقيق الأرصدة ومطابقة الكشوفات' },
            { name: 'تدبير الأجور', context: 'مراجعة حسابات الرواتب والاقتطاعات' },
          ],
        },
        {
          id: 'tools',
          title: 'الأدوات المكتبية',
          subtitle: 'الإنتاجية والتحليل',
          items: [
            { name: 'حزمة Office', context: 'الجداول المالية، التقارير المنظمة، وتحليل المعطيات' },
          ],
        },
        {
          id: 'languages',
          title: 'اللغات',
          subtitle: 'التواصل متعدد اللغات',
          items: [
            { name: 'العربية', context: 'اللغة الأم' },
            { name: 'الفرنسية', context: 'إتقان أكاديمي ومهني' },
            { name: 'الإنجليزية', context: 'قراءة تقنية، كتابة وتواصل' },
          ],
        },
      ],
    },
    beyond: {
      eyebrow: '06. خارج أوقات الدراسة',
      title: 'مسافات طويلة، رياضة، وقمم عالية.',
      paragraph:
        'بعيداً عن المخططات والبرمجة، أستمد طاقتي من الحركة والطبيعة. أواظب على التمارين الرياضية في النادي، وأستمتع بركوب الدراجة — ومن أبرزها جولة تجاوزت 60 كيلومتراً علمتني قيمة الإيقاع المستمر — وأستعد حالياً لتسلق جبل توبقال. الصعود الطويل في الجبال يشبه كثيراً تصحيح دارة معقدة: الصبر، الابتسامة، ومواصلة التقدم نحو الأعلى.',
      highlights: [
        { label: 'ركوب الدراجات', detail: 'إتمام مسافة +60 كلم' },
        { label: 'الرياضة', detail: 'تدريب منتظم في النادي الرياضي' },
        { label: 'الهدف القادم', detail: 'الاستعداد لصعود قمة توبقال' },
      ],
    },
    vision: {
      eyebrow: '07. الأهداف والرؤية',
      title: 'إلى أين أتجه',
      statement:
        'أسعى لأن أكون مهندساً يجمع بين العمق التقني والوضوح الاقتصادي، لتصميم برمجيات وأدوات ذكية وأنظمة عملية تحل مشكلات حقيقية. ومع الوقت، أطمح للتدرج نحو القيادة التقنية حيث يلتقي الفضول والانضباط وروح الفريق لتحويل الأفكار الطموحة إلى واقع ملموس.',
    },
    contact: {
      eyebrow: '08. التواصل',
      title: 'لنبقَ على تواصل',
      subtitle:
        'أرحب بالتواصل مع مسؤولي التوظيف، المشرفين على التدريب، الأساتذة، وكل من يشاركني شغف البناء والهندسة.',
      emailLabel: 'البريد الإلكتروني',
      linkedinLabel: 'لينكدإن',
      cityLabel: 'المدينة',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ!',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'مثال: سلمى العلمي',
        emailLabel: 'بريدك الإلكتروني',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'فرصة تدريب / استفسار عن مشروع',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اكتب رسالتك هنا...',
        submitButton: 'فتح في تطبيق البريد',
        submittedNote:
          'سيتم فتح تطبيق البريد الإلكتروني لديك مع مسودة موجهة إلى aymanoff0@gmail.com. إن لم يفتح تلقائياً، استخدم الرابط المباشر أدناه:',
        openMailClientAgain: 'فتح المسودة مجدداً',
        validation: {
          nameRequired: 'يرجى إدخال اسمك.',
          emailRequired: 'يرجى إدخال بريدك الإلكتروني.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
          subjectRequired: 'يرجى إدخال موضوع الرسالة.',
          messageRequired: 'يرجى كتابة نص الرسالة.',
        },
      },
    },
    cvModal: {
      title: 'السيرة الذاتية — أيمن البشار',
      placeholderNotice:
        '[مساحة ملف CV PDF] ضع ملف PDF في مجلد public/Aymen_Elbachar_CV.pdf وحدّث PROFILE_META.cvPdfUrl في src/data/portfolioData.ts. يمكنك حالياً طباعة هذا الملخص كـ PDF أو تحميله بصيغة Markdown.',
      downloadTextSummary: 'تحميل الملخص (.md)',
      printPdf: 'طباعة / حفظ كـ PDF',
      close: 'إغلاق',
    },
    footer: {
      copyright: 'أيمن البشار',
      builtIn: 'مراكش، المغرب',
      backToTop: 'العودة إلى الأعلى',
    },
  },
};
