"use client";

import { Mail } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { AppLogoIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ResumeSection } from "@/components/portfolio/resume-section";
import { SanFranciscoLocation } from "@/components/portfolio/san-francisco-location";
import { useLocale, type Localized } from "@/lib/i18n/locale";
import { resume } from "@/lib/resume";

const heroLinks = [
  { href: resume.github, label: "GitHub", icon: GitHubIcon },
  { href: resume.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: `mailto:${resume.email}`, label: "Email", icon: Mail },
];

const lapwiseDescription: Localized<string> = {
  en: "As an F1 nerd, I scoured the web for a place to explore all the data I wanted. I couldn't find it, so I built Lapwise: race replays, historical results, and an AI analyst for the questions I find myself asking after a race.",
  es: "Como fanático de la F1, recorrí la web buscando un lugar donde explorar todos los datos que quería. No lo encontré, así que creé Lapwise: repeticiones, resultados históricos y un analista de IA para las preguntas que me hago después de cada carrera.",
};

const lapwiseViews: Array<{
  id: string;
  url: string;
  image: string;
  label: Localized<string>;
  alt: Localized<string>;
}> = [
  {
    id: "replay", url: "https://lapwise.dev/", image: "/lapwise/home-current.jpg",
    label: { en: "Replay", es: "Repetición" },
    alt: { en: "Lapwise race replay with the circuit, driver positions, and telemetry", es: "Repetición de Lapwise con el circuito, las posiciones y la telemetría" },
  },
  {
    id: "clutch", url: "https://lapwise.dev/ask", image: "/lapwise/clutch-current.jpg",
    label: { en: "Clutch AI", es: "Clutch IA" },
    alt: { en: "Clutch AI championship analysis with a cumulative points chart", es: "Análisis del campeonato de Clutch IA con un gráfico de puntos acumulados" },
  },
  {
    id: "results", url: "https://lapwise.dev/results/2026", image: "/lapwise/results-current.jpg",
    label: { en: "Results", es: "Resultados" },
    alt: { en: "Lapwise driver and constructor standings and championship charts", es: "Clasificaciones de pilotos y constructores y gráficos del campeonato en Lapwise" },
  },
];

function LapwiseProjectSection() {
  const { t } = useLocale();
  const [activeView, setActiveView] = useState(lapwiseViews[0]);
  return (
    <section id="projects" className="portfolio-project-section" style={{ viewTransitionName: "project-lapwise" }}>
      <h2 className="portfolio-section-title">{t({ en: "Projects", es: "Proyectos" })}</h2>
      <article className="portfolio-glass portfolio-project">
        <h3 className="portfolio-project-heading">
          <a href="https://lapwise.dev" target="_blank" rel="noreferrer" aria-label="Lapwise">
            <Image src="/lapwise/wordmark-light.webp" alt="Lapwise" width={155} height={42} className="portfolio-wordmark portfolio-wordmark-light" />
            <Image src="/lapwise/wordmark-dark.webp" alt="Lapwise" width={155} height={42} className="portfolio-wordmark portfolio-wordmark-dark" />
          </a>
        </h3>
        <div className="portfolio-screen">
          <div className="portfolio-screen-bar" aria-hidden="true"><span className="portfolio-window-dots"><span /><span /><span /></span><span>lapwise.dev</span><span>···</span></div>
          <a href={activeView.url} target="_blank" rel="noreferrer" aria-label={`${t({ en: "Open Lapwise", es: "Abrir Lapwise" })}: ${t(activeView.label)}`}>
            <Image src={activeView.image} alt={t(activeView.alt)} width={1440} height={1000} sizes="(min-width: 1024px) 900px, 90vw" className="portfolio-screenshot" />
          </a>
        </div>
        <div className="portfolio-project-controls">
          <div className="portfolio-view-buttons" role="group" aria-label={t({ en: "Lapwise preview", es: "Vista previa de Lapwise" })}>
            {lapwiseViews.map((view) => <button key={view.id} type="button" onClick={() => setActiveView(view)} aria-pressed={activeView.id === view.id}>{t(view.label)}</button>)}
          </div>
          <a href="https://lapwise.dev" target="_blank" rel="noreferrer">{t({ en: "Explore Lapwise", es: "Explorar Lapwise" })}</a>
        </div>
        <p className="portfolio-project-story">{t(lapwiseDescription)}</p>
      </article>
    </section>
  );
}

function ResumeSnapshot() {
  const { t } = useLocale();
  const current = resume.experience[0];
  return (
    <aside className="portfolio-glass portfolio-hero-card" aria-label={t({ en: "Current role and university", es: "Puesto actual y universidad" })} style={{ viewTransitionName: "hero-aside" }}>
      <div>
        <div className="portfolio-company">{current.logo && <Image src={current.logo} width={24} height={24} alt="" className="portfolio-employer-mark" />}{current.company}</div>
        <h2>{t(current.role)}</h2>
        <SanFranciscoLocation label={t(current.location)} />
      </div>
      <a href="#education" className="portfolio-hero-university">
        <AppLogoIcon />
        <span>
          <strong>UNC Chapel Hill</strong>
          <span>{t({ en: "Computer Science, Stats & Analytics", es: "Informática, Estadística y Analítica" })}</span>
        </span>
      </a>
    </aside>
  );
}

export default function HomePage() {
  const { t } = useLocale();
  return (
    <div data-section="home" className="portfolio-home">
      <section className="portfolio-hero" style={{ viewTransitionName: "hero" }}>
        <div><h1>Cole <span>Henry</span></h1><p className="portfolio-bio">{t(resume.bio)}</p><div className="portfolio-social">{heroLinks.map(({ href, label, icon: Icon }) => <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}><Icon />{label}</a>)}</div></div>
        <ResumeSnapshot />
      </section>
      <LapwiseProjectSection />
      <ResumeSection />
    </div>
  );
}
