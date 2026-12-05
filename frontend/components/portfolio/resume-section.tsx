"use client";

import Image from "next/image";
import { HighlightedText } from "@/components/portfolio/highlighted-text";
import { localizeDate, useLocale } from "@/lib/i18n/locale";
import { ui } from "@/lib/i18n/ui";
import { resume, type Experience } from "@/lib/resume";

function JobRole({ job, showLocation = true }: { job: Experience; showLocation?: boolean }) {
  const { locale, t } = useLocale();
  const end = job.end === "present" ? t({ en: "Present", es: "Actualidad" }) : localizeDate(job.end, locale);
  return (
    <div className="portfolio-job-role">
      <h4>{t(job.role)}</h4>
      <p className="portfolio-job-meta"><span>{localizeDate(job.start, locale)} - {end}</span>{showLocation && job.location ? <span>{t(job.location)}</span> : null}</p>
      {job.bullets.length > 0 && <ul>{job.bullets.map((bullet) => <li key={bullet.en.text}><HighlightedText value={t(bullet)} /></li>)}</ul>}
    </div>
  );
}

function CompanyHeading({ job }: { job: Experience }) {
  if (job.parentCompany) {
    return (
      <div className="portfolio-company-group">
        {job.logo && <Image src={job.logo} width={32} height={32} alt="" className="portfolio-employer-mark portfolio-interscope-mark" />}
        <div>
          <h3 className="portfolio-company">{job.company}</h3>
          <p className="portfolio-parent-company">{job.parentCompany}</p>
        </div>
      </div>
    );
  }
  return (
    <h3 className="portfolio-company">{job.logo && <Image src={job.logo} width={28} height={28} alt="" className="portfolio-employer-mark" />}{job.company}</h3>
  );
}

export function ResumeSection() {
  const { locale, t } = useLocale();
  const strings = ui[locale].resume;
  const recent = resume.experience.slice(0, 3);
  const companies = [...new Set(recent.map((job) => job.company))];
  return (
    <section id="resume" className="portfolio-resume" style={{ viewTransitionName: "resume" }}>
      <div className="portfolio-experience">
        <div className="portfolio-section-heading"><h2 className="portfolio-section-title">{t({ en: "Experience", es: "Experiencia" })}</h2><a href={t(resume.pdf)} download>{strings.downloadPdf}</a></div>
        {companies.map((company) => {
          const jobs = recent.filter((job) => job.company === company);
          return <article className="portfolio-job" key={company}><CompanyHeading job={jobs[0]} />{jobs.map((job, index) => <JobRole key={`${job.company}-${job.start}`} job={job} showLocation={index === 0} />)}</article>;
        })}
        <details className="portfolio-earlier"><summary>{t({ en: "Earlier experience", es: "Experiencia anterior" })}</summary>{resume.experience.slice(3).map((job) => <article key={`${job.company}-${job.start}`} className="portfolio-job"><CompanyHeading job={job} /><JobRole job={job} /></article>)}</details>
      </div>
      <aside className="portfolio-sidebar">
        <section id="education" className="portfolio-education-section">
          <h2 className="portfolio-section-title">{strings.education}</h2>
          {resume.education.map((edu) => <article className="portfolio-education" key={edu.school}><Image src="/old-well.png" width={600} height={400} sizes="(min-width: 780px) 260px, (min-width: 481px) 45vw, 110px" alt={t({ en: "The Old Well at UNC Chapel Hill", es: "El Old Well de UNC Chapel Hill" })} className="portfolio-well" /><div><h3>{edu.school.replace(" at ", "\nat ")}</h3><div className="portfolio-degrees">{t(edu.degrees).map((degree) => <p key={degree}>{degree}</p>)}</div><p className="portfolio-meta">{edu.start} - {edu.end}</p></div></article>)}
        </section>
        <section className="portfolio-skills">
          <h2 className="portfolio-section-title">{strings.skills}</h2>
          {resume.skills.map((group) => <div className="portfolio-skill-group" key={group.label.en}><h3>{t(group.label)}</h3><p>{group.skills.join(" · ")}</p></div>)}
          <dl className="portfolio-languages" aria-label={strings.languages}>{resume.languages.map((language) => <div key={language.language.en}><dt>{t(language.language)}</dt><dd>{t(language.level)}</dd></div>)}</dl>
        </section>
      </aside>
    </section>
  );
}
