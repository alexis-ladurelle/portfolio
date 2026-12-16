import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface ProjectPreviewAsset {
  file: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
  previews?: readonly ProjectPreviewAsset[];
}

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export interface EducationItem {
  degree: string;
  period: string;
  detail: string;
}

const resources = {
  fr: {
    translation: {
      meta: {
        title: "Alexis Ladurelle - Développeur Front-End React & Next.js",
        description:
          "Portfolio d'Alexis Ladurelle, développeur web front-end (React, Next.js, TypeScript) à Metz & Luxembourg. En recherche de stage dès février 2027.",
        ogImageAlt:
          "Alexis Ladurelle - Développeur Web Front-End (React / Next.js) à Metz et Luxembourg",
        skipToContent: "Aller au contenu principal",
      },
      nav: {
        ariaLabel: "Navigation principale",
        experience: "Expérience",
        projects: "Projets",
        about: "Compétences",
        contact: "Contact",
        langGroupLabel: "Choisir la langue du site",
        toggleLang: "Switch language to English (langue actuelle : Français)",
        switchToLight: "Activer le thème clair",
        switchToDark: "Activer le thème sombre",
      },
      hero: {
        role: "Développeur web front-end (React / Next.js) - sensibilité UX/UI",
        summary:
          "Étudiant en 3e année de BUT Informatique à l'IUT de Metz (parcours Réalisation d'Applications). J'aime concevoir des interfaces claires, rapides et soignées, de la maquette Figma jusqu'à la mise en production.",
        propsLabel: "Informations clés",
        availabilityKey: "Recherche",
        availabilityVal: "Stage en développement web - février 2027",
        educationKey: "Formation",
        educationVal: "BUT 3 Informatique, IUT de Metz (2024 – 2027)",
        locationKey: "Mobilité",
        locationVal: "Metz (permis B, véhiculé)",
        linksKey: "Liens",
        emailLink: "E-mail",
      },
      experience: {
        heading: "Expérience",
        items: [
          {
            role: "Développeur Web (Stagiaire)",
            company: "Dekan Group, Luxembourg",
            period: "Avr. 2026 – Juin 2026",
            highlights: [
              "Refonte complète du site web de l'entreprise avec une architecture moderne intégrant l'ensemble des services et certifications (dont Fit 4 AI)",
              "Développement front-end, amélioration de l'UX/UI, ajout de fonctionnalités et correctifs sur des projets clients en production",
              "Conception de composants, wireframes et maquettes haute fidélité sur Figma",
              "Études de marché et audits UX/UI ciblés (navigation, ergonomie, parcours utilisateur) sur des applications clientes",
            ],
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma"],
          },
        ] satisfies readonly ExperienceItem[],
      },
      projects: {
        heading: "Projets",
        expandPreview: "Voir l'aperçu",
        closePreview: "Fermer l'aperçu",
        prevPreview: "Aperçu précédent",
        nextPreview: "Aperçu suivant",
        previewDialogLabel: "Aperçu du projet",
        items: [
          {
            id: "ecotri",
            title: "EcoTri - tri des déchets par IA",
            context: "BUT 3 Informatique, en cours",
            summary:
              "Application mobile qui identifie et classe les déchets pris en photo pour indiquer la bonne consigne de tri.",
            highlights: [
              "Développement en équipe de 4 avec React Native (Expo SDK 57), TypeScript, expo-router, NativeWind et Zustand",
              "Intégration prévue d'un modèle TensorFlow Lite pour la reconnaissance en temps réel (react-native-vision-camera, fast-tflite)",
            ],
            tags: [
              "React Native",
              "Expo",
              "TypeScript",
              "NativeWind",
              "Zustand",
              "TensorFlow Lite",
            ],
          },
          {
            id: "exams",
            title: "Refonte d'une application de gestion d'examens",
            context: "BUT 2 Informatique",
            summary:
              "Reprise et réécriture complète d'une application PHP/MySQL de placement d'étudiants en salle d'examen.",
            highlights: [
              "Démarche itérative en équipe (3-4 personnes) : analyse de l'existant et identification des failles de sécurité",
              "Refonte architecturale séparant nettement le front-end et le back-end",
            ],
            tags: ["PHP", "MySQL", "Sécurité", "Architecture"],
            previews: [
              {
                file: "assets/placement1.png",
                caption: "Éditeur interactif de plan de salle (grille, tables et bureau enseignant)",
                alt: "Interface d'édition de la salle F35 permettant de configurer les rangées, colonnes, tables 2x1 et bureau enseignant sur une grille interactive",
                width: 3406,
                height: 1910,
              },
              {
                file: "assets/placement2.png",
                caption: "Placement automatique des étudiants, glisser-déposer et export PDF",
                alt: "Interface de gestion des placements affichant la stratégie de placement automatique, le plan des étudiants placés par siège et l'export PDF",
                width: 3406,
                height: 1910,
              },
            ],
          },
          {
            id: "just-park-it",
            title: "Just Park It - guidage vers les parkings",
            context: "BUT 2 Informatique",
            summary:
              "Application client-serveur de guidage vers les places disponibles exploitant la géolocalisation et les données ouvertes de l'Eurométropole de Metz.",
            highlights: [
              "Développée en équipe de 5 : filtrage par type de véhicule (PMR, électrique), gestion de profils et architecture réseau sécurisée",
            ],
            tags: ["TypeScript", "Leaflet", "Open Data", "PHP", "MySQL"],
            previews: [
              {
                file: "assets/just-park-it.png",
                alt: "Affiche de présentation Just Park It montrant la carte mobile interactive sur l'île du Saulcy et le centre de Metz",
                width: 1697,
                height: 2400,
              },
            ],
          },
          {
            id: "llama",
            title: "Llama - contribution open source (e-learning)",
            context: "2024 – 2025",
            summary:
              "Développement de la landing page et de composants React réutilisables pour la plateforme d'apprentissage Llama.",
            highlights: [],
            tags: ["React", "Open Source", "Composants UI"],
          },
        ] satisfies readonly ProjectItem[],
      },
      about: {
        skillsHeading: "Compétences",
        skillGroups: [
          {
            label: "Frameworks & UI",
            items: [
              "React",
              "Next.js",
              "React Native (Expo)",
              "Tailwind CSS",
              "NativeWind",
              "Framer Motion",
              "Flutter",
            ],
          },
          {
            label: "Langages",
            items: [
              "TypeScript",
              "JavaScript",
              "PHP",
              "SQL",
              "Java",
              "HTML / CSS",
            ],
          },
          {
            label: "Outils & Design",
            items: [
              "Figma",
              "Git / GitHub / GitLab",
              "VS Code",
              "Linux",
              "Markdown",
              "LaTeX",
            ],
          },
          {
            label: "Méthodes & Langues",
            items: [
              "Agile",
              "Tests unitaires (Deno)",
              "Code review",
              "Principes SOLID",
              "Français (natif)",
              "Anglais (B2)",
            ],
          },
        ] satisfies readonly SkillGroup[],
        educationHeading: "Formation",
        educationItems: [
          {
            degree: "BUT Informatique - parcours Réalisation d'Applications",
            period: "Sept. 2024 – Juin 2027",
            detail: "IUT de Metz, Université de Lorraine",
          },
          {
            degree: "Baccalauréat général",
            period: "Juil. 2024",
            detail:
              "Spécialités NSI, Anglais monde contemporain, Sciences de l'ingénieur",
          },
        ] satisfies readonly EducationItem[],
      },
      contact: {
        heading: "Contact",
        desc: "À la recherche d'un stage en développement web pour février 2027 (Metz, Grand Est ou Luxembourg - permis B, véhiculé).",
        sendEmail: "Envoyer un e-mail",
        copyEmail: "Copier l'adresse",
        copiedEmail: "Copiée",
      },
      footer: {
        rights: `© ${new Date().getFullYear()} Alexis Ladurelle`,
        location: "Metz, France",
        backToTop: "Remonter en haut de la page",
      },
    },
  },
  en: {
    translation: {
      meta: {
        title: "Alexis Ladurelle - Front-End Web Developer (React, Next.js)",
        description:
          "Portfolio of Alexis Ladurelle, front-end web developer (React, Next.js, TypeScript) in Metz & Luxembourg. Seeking a February 2027 web internship.",
        ogImageAlt:
          "Alexis Ladurelle - Front-End Web Developer (React / Next.js) in Metz and Luxembourg",
        skipToContent: "Skip to main content",
      },
      nav: {
        ariaLabel: "Primary navigation",
        experience: "Experience",
        projects: "Projects",
        about: "Skills",
        contact: "Contact",
        langGroupLabel: "Choose site language",
        toggleLang: "Passer le site en français (current language: English)",
        switchToLight: "Switch to light theme",
        switchToDark: "Switch to dark theme",
      },
      hero: {
        role: "Front-end web developer (React / Next.js) - UX/UI-minded",
        summary:
          "Third-year Computer Science (BUT) student at IUT de Metz (Application Development track). I design and build clear, fast interfaces from Figma wireframes to production.",
        propsLabel: "Key details",
        availabilityKey: "Seeking",
        availabilityVal: "Web development internship - February 2027",
        educationKey: "Education",
        educationVal: "BUT Computer Science (Year 3), IUT de Metz (2024 – 2027)",
        locationKey: "Mobility",
        locationVal: "Metz, France (driver's license & car)",
        linksKey: "Links",
        emailLink: "Email",
      },
      experience: {
        heading: "Experience",
        items: [
          {
            role: "Web Developer Intern",
            company: "Dekan Group, Luxembourg",
            period: "Apr 2026 – Jun 2026",
            highlights: [
              "Full rebuild of the company website on a modern architecture integrating all services and certifications (including Fit 4 AI)",
              "Front-end development, UX/UI improvements, feature delivery, and bug fixes on live client projects",
              "Component design, wireframes, and high-fidelity mockups in Figma",
              "Market research and targeted UX/UI audits (navigation, usability, user flows) for client applications",
            ],
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma"],
          },
        ] satisfies readonly ExperienceItem[],
      },
      projects: {
        heading: "Projects",
        expandPreview: "View preview",
        closePreview: "Close preview",
        prevPreview: "Previous preview",
        nextPreview: "Next preview",
        previewDialogLabel: "Project preview",
        items: [
          {
            id: "ecotri",
            title: "EcoTri - AI waste-sorting mobile app",
            context: "Year 3 CS, in progress",
            summary:
              "Mobile application that identifies and classifies photographed waste to point users to the right recycling bin.",
            highlights: [
              "Built in a 4-person team using React Native (Expo SDK 57), TypeScript, expo-router, NativeWind, and Zustand",
              "Planned on-device TensorFlow Lite integration for real-time recognition (react-native-vision-camera, fast-tflite)",
            ],
            tags: [
              "React Native",
              "Expo",
              "TypeScript",
              "NativeWind",
              "Zustand",
              "TensorFlow Lite",
            ],
          },
          {
            id: "exams",
            title: "Exam seating management app rewrite",
            context: "Year 2 CS",
            summary:
              "Complete overhaul and rewrite of a legacy PHP/MySQL application used to assign students to exam rooms.",
            highlights: [
              "Iterative 3–4 person team effort: legacy code audit and security vulnerability remediation",
              "Clean architectural split separating front-end and back-end responsibilities",
            ],
            tags: ["PHP", "MySQL", "Security", "Architecture"],
            previews: [
              {
                file: "assets/placement1.png",
                caption: "Interactive room layout editor (grid, student desks, and teacher desk)",
                alt: "Room F35 layout editor showing interactive grid configuration for rows, columns, 2x1 desks, and teacher desk",
                width: 3406,
                height: 1910,
              },
              {
                file: "assets/placement2.png",
                caption: "Automated student seating strategy, drag-and-drop seats, and PDF export",
                alt: "Exam seating management screen showing automated alternate seating strategy, assigned student seats, and PDF export controls",
                width: 3406,
                height: 1910,
              },
            ],
          },
          {
            id: "just-park-it",
            title: "Just Park It - real-time parking guidance",
            context: "Year 2 CS",
            summary:
              "Client-server parking finder leveraging geolocation and Eurométropole de Metz open data.",
            highlights: [
              "Built in a 5-person team: vehicle-type filtering (accessible PRM, EV), user profiles, and secure network architecture",
            ],
            tags: ["TypeScript", "Leaflet", "Open Data", "PHP", "MySQL"],
            previews: [
              {
                file: "assets/just-park-it.png",
                alt: "Just Park It presentation sheet showing the mobile interactive map across Île du Saulcy and central Metz",
                width: 1697,
                height: 2400,
              },
            ],
          },
          {
            id: "llama",
            title: "Llama - open-source contribution (e-learning)",
            context: "2024 – 2025",
            summary:
              "Built the landing page and reusable React UI components for the Llama learning platform.",
            highlights: [],
            tags: ["React", "Open Source", "UI Components"],
          },
        ] satisfies readonly ProjectItem[],
      },
      about: {
        skillsHeading: "Skills",
        skillGroups: [
          {
            label: "Frameworks & UI",
            items: [
              "React",
              "Next.js",
              "React Native (Expo)",
              "Tailwind CSS",
              "NativeWind",
              "Framer Motion",
              "Flutter",
            ],
          },
          {
            label: "Languages",
            items: [
              "TypeScript",
              "JavaScript",
              "PHP",
              "SQL",
              "Java",
              "HTML / CSS",
            ],
          },
          {
            label: "Tools & Design",
            items: [
              "Figma",
              "Git / GitHub / GitLab",
              "VS Code",
              "Linux",
              "Markdown",
              "LaTeX",
            ],
          },
          {
            label: "Methods & Spoken Languages",
            items: [
              "Agile",
              "Unit testing (Deno)",
              "Code review",
              "SOLID principles",
              "French (native)",
              "English (B2)",
            ],
          },
        ] satisfies readonly SkillGroup[],
        educationHeading: "Education",
        educationItems: [
          {
            degree: "BUT Computer Science - Application Development track",
            period: "Sep 2024 – Jun 2027",
            detail: "IUT de Metz, Université de Lorraine",
          },
          {
            degree: "French General Baccalaureate",
            period: "Jul 2024",
            detail:
              "Computer Science (NSI), Contemporary World English, Engineering Sciences",
          },
        ] satisfies readonly EducationItem[],
      },
      contact: {
        heading: "Contact",
        desc: "Looking for a web development internship starting February 2027 (Metz, Grand Est, or Luxembourg - driver's license & car).",
        sendEmail: "Send email",
        copyEmail: "Copy address",
        copiedEmail: "Copied",
      },
      footer: {
        rights: `© ${new Date().getFullYear()} Alexis Ladurelle`,
        location: "Metz, France",
        backToTop: "Back to top of page",
      },
    },
  },
} as const;

const SITE_URL = "https://alexis-ladurelle.github.io/portfolio/";

function getInitialLanguage(): "fr" | "en" {
  if (typeof window === "undefined") return "fr";
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param && param.toLowerCase().startsWith("en")) return "en";
  return "fr";
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

function syncDocumentLang(lng: string, syncUrl = false) {
  if (typeof document === "undefined") return;
  const normalized: "fr" | "en" = lng.startsWith("en") ? "en" : "fr";
  const meta = resources[normalized].translation.meta;
  const canonicalUrl =
    normalized === "en" ? `${SITE_URL}?lang=en` : SITE_URL;

  document.documentElement.lang = normalized;
  document.title = meta.title;

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent(
    'meta[property="og:locale"]',
    normalized === "en" ? "en_US" : "fr_FR"
  );
  setMetaContent('meta[property="og:image:alt"]', meta.ogImageAlt);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
  setMetaContent('meta[name="twitter:image:alt"]', meta.ogImageAlt);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute("href", canonicalUrl);
  }

  if (syncUrl && typeof window !== "undefined") {
    const url = new URL(window.location.href);
    if (normalized === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    const currentRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextRelative !== currentRelative) {
      window.history.replaceState(null, "", nextRelative);
    }
  }
}

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  lng: initialLang,
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
  resources,
});

syncDocumentLang(i18n.language || initialLang, false);
i18n.on("languageChanged", (lng) => {
  syncDocumentLang(lng, true);
});

export default i18n;
