import { useMemo } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import ContactForm from "./components/contact-form.tsx";
import {
  EntryFooter,
  EntryHeader,
  EntryHighlights,
  EntryRoot,
  EntrySummary,
  EntryTags,
} from "./components/entry.tsx";
import Footer from "./components/footer.tsx";
import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from "./components/i18n.ts";
import LangSwitcher from "./components/lang-switcher.tsx";
import ProjectCard from "./components/project-card.tsx";
import ThemeProvider from "./components/theme-provider.tsx";
import ThemeToggle from "./components/theme-toggle.tsx";
import ToTopBtn from "./components/to-top-btn.tsx";

const BASE = import.meta.env.BASE_URL;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const NAV_ITEMS = [
  { href: "#experience", labelKey: "nav.experience" },
  { href: "#projects", labelKey: "nav.projects" },
  { href: "#about", labelKey: "nav.about" },
  { href: "#contact", labelKey: "nav.contact" },
] as const;

const NOTE_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.16,
      ease: EASE_OUT_EXPO,
      staggerChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: {
      duration: 0.13,
      ease: [0.4, 0, 1, 1] as const,
    },
  },
};

const SECTION_VARIANTS = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: EASE_OUT_EXPO,
    },
  },
};

function NavLabel({
  lang,
  labelKey,
}: {
  lang: "fr" | "en";
  labelKey: (typeof NAV_ITEMS)[number]["labelKey"];
}) {
  const { i18n } = useTranslation();
  const t = useMemo(() => i18n.getFixedT(lang), [i18n, lang]);

  return (
    <motion.span
      initial={{ opacity: 0, y: -2 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 2 }}
      transition={{ duration: 0.13, ease: EASE_OUT_EXPO }}
      className="inline-block"
    >
      {t(labelKey)}
    </motion.span>
  );
}

function NoteContent({ lang }: { lang: "fr" | "en" }) {
  const { i18n } = useTranslation();
  const t = useMemo(() => i18n.getFixedT(lang), [i18n, lang]);

  const experiences = t("experience.items", {
    returnObjects: true,
  }) as readonly ExperienceItem[];

  const projects = t("projects.items", {
    returnObjects: true,
  }) as readonly ProjectItem[];

  const skillGroups = t("about.skillGroups", {
    returnObjects: true,
  }) as readonly SkillGroup[];

  const educationItems = t("about.educationItems", {
    returnObjects: true,
  }) as readonly EducationItem[];

  return (
    <motion.div
      variants={NOTE_VARIANTS}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-12 pt-8 sm:space-y-16 sm:pt-14"
    >
      {/* Note header & Obsidian-style frontmatter properties */}
      <motion.section
        variants={SECTION_VARIANTS}
        aria-labelledby="hero-heading"
        className="space-y-5 sm:space-y-6"
      >
        <div className="space-y-1.5">
          <h1
            id="hero-heading"
            className="text-2xl font-bold tracking-tight text-balance text-heading min-[400px]:text-3xl sm:text-4xl"
          >
            Alexis Ladurelle
          </h1>
          <p className="text-sm text-muted sm:text-base">{t("hero.role")}</p>
        </div>

        <p className="text-base leading-relaxed text-body">
          {t("hero.summary")}
        </p>

        {/* Obsidian note properties block */}
        <dl
          aria-label={t("hero.propsLabel")}
          className="divide-y divide-line border-y border-line text-xs sm:text-sm"
        >
          <div className="grid grid-cols-1 gap-1 py-2.5 min-[480px]:grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="text-muted">{t("hero.availabilityKey")}</dt>
            <dd className="flex items-center gap-2 font-medium text-heading">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              <span>{t("hero.availabilityVal")}</span>
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-2.5 min-[480px]:grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="text-muted">{t("hero.educationKey")}</dt>
            <dd className="text-body">{t("hero.educationVal")}</dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-2.5 min-[480px]:grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="text-muted">{t("hero.locationKey")}</dt>
            <dd className="text-body">{t("hero.locationVal")}</dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-2.5 min-[480px]:grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="text-muted">{t("hero.linksKey")}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-2">
              <a
                href="https://github.com/alexis-ladurelle"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link hit-target-y inline-flex items-center"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/alexis-ladurelle/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link hit-target-y inline-flex items-center"
              >
                LinkedIn
              </a>
              <a
                href="mailto:alexis.ladurelle.pro@gmail.com"
                className="text-link hit-target-y inline-flex items-center"
              >
                {t("hero.emailLink")}
              </a>
            </dd>
          </div>
        </dl>
      </motion.section>

      {/* Experience */}
      <motion.section
        variants={SECTION_VARIANTS}
        id="experience"
        aria-labelledby="experience-heading"
        className="scroll-mt-6 space-y-5 sm:space-y-6"
      >
        <h2
          id="experience-heading"
          className="text-lg font-bold tracking-tight text-balance text-heading sm:text-xl"
        >
          {t("experience.heading")}
        </h2>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <EntryRoot key={`${exp.company}-${exp.period}`}>
              <EntryHeader
                title={exp.role}
                subtitle={exp.company}
                meta={exp.period}
              />
              <EntryHighlights items={exp.highlights} tone="body" />
              <EntryFooter>
                <EntryTags tags={exp.tags} />
              </EntryFooter>
            </EntryRoot>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section
        variants={SECTION_VARIANTS}
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-6 space-y-6 border-t border-line pt-10 sm:space-y-8 sm:pt-12"
      >
        <h2
          id="projects-heading"
          className="text-lg font-bold tracking-tight text-balance text-heading sm:text-xl"
        >
          {t("projects.heading")}
        </h2>

        <div className="divide-y divide-line">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className={idx === 0 ? "pb-6 sm:pb-8" : "py-6 last:pb-0 sm:py-8"}
            >
              <EntryRoot>
                <EntryHeader title={project.title} meta={project.context} />
                <EntrySummary>{project.summary}</EntrySummary>
                <EntryHighlights items={project.highlights} />
                <EntryFooter>
                  <EntryTags tags={project.tags} />
                  {project.previews && project.previews.length > 0 ? (
                    <ProjectCard
                      title={project.title}
                      baseUrl={BASE}
                      previews={project.previews}
                      lang={lang}
                    />
                  ) : null}
                </EntryFooter>
              </EntryRoot>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        variants={SECTION_VARIANTS}
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-6 space-y-5 border-t border-line pt-10 sm:space-y-6 sm:pt-12"
      >
        <h2
          id="about-heading"
          className="text-lg font-bold tracking-tight text-balance text-heading sm:text-xl"
        >
          {t("about.skillsHeading")}
        </h2>

        <div className="grid gap-5 min-[480px]:grid-cols-2 sm:gap-6">
          {skillGroups.map((group) => (
            <div key={group.label} className="space-y-2">
              <h3 className="text-xs font-medium text-muted">{group.label}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line bg-surface px-2.5 py-1 text-xs font-medium text-heading"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section
        variants={SECTION_VARIANTS}
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-6 space-y-4 border-t border-line pt-10 sm:pt-12"
      >
        <h2
          id="education-heading"
          className="text-lg font-bold tracking-tight text-balance text-heading sm:text-xl"
        >
          {t("about.educationHeading")}
        </h2>

        <div className="divide-y divide-line">
          {educationItems.map((edu) => (
            <div
              key={edu.degree}
              className="flex flex-col gap-1 py-3.5 min-[480px]:flex-row min-[480px]:items-baseline min-[480px]:justify-between min-[480px]:gap-4"
            >
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-balance text-heading sm:text-base">
                  {edu.degree}
                </h3>
                <p className="text-xs text-muted sm:text-sm">{edu.detail}</p>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums text-muted sm:text-sm">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Direct Contact */}
      <motion.section
        variants={SECTION_VARIANTS}
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-6 border-t border-line pt-10 sm:pt-12"
      >
        <ContactForm lang={lang} />
      </motion.section>
    </motion.div>
  );
}

function App() {
  const { t, i18n } = useTranslation();
  const currentLang: "fr" | "en" = i18n.language?.startsWith("en")
    ? "en"
    : "fr";

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3.5 focus:py-2 focus:text-sm focus:font-bold focus:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
        >
          {t("meta.skipToContent")}
        </a>

        {/* Minimal top toolbar */}
        <header className="note-column pt-4 sm:pt-8 lg:pt-10">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3 sm:pb-4">
            <nav
              aria-label={t("nav.ariaLabel")}
              className="-ml-1.5 flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] sm:-ml-2.5 sm:gap-1.5 [&::-webkit-scrollbar]:hidden"
            >
              {NAV_ITEMS.map(({ href, labelKey }) => (
                <a
                  key={href}
                  href={href}
                  className="focus-ring hit-target-y inline-flex h-8 shrink-0 items-center rounded-md px-1.5 text-xs font-medium whitespace-nowrap text-muted transition-colors hover:bg-surface hover:text-heading active:opacity-80 sm:h-9 sm:px-2.5 sm:text-sm"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <NavLabel
                      key={currentLang}
                      lang={currentLang}
                      labelKey={labelKey}
                    />
                  </AnimatePresence>
                </a>
              ))}
            </nav>

            <div className="-mr-1.5 flex shrink-0 items-center gap-1.5">
              <LangSwitcher />
              <span aria-hidden="true" className="h-3.5 w-px bg-line" />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="note-column focus:outline-none"
        >
          <AnimatePresence mode="wait">
            <NoteContent key={currentLang} lang={currentLang} />
          </AnimatePresence>
        </main>

        <Footer />
        <ToTopBtn />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
