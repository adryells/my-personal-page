import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiDownload, FiPrinter, FiBriefcase, FiBookOpen, FiCode, FiFolder } from 'react-icons/fi';
import data from '../services/resumeData.json';
import Seo from '../components/Seo';
import styles from './Resume.module.css';

interface ExperienceEntry {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
}

interface ProjectEntry {
  title: string;
  year?: string;
  description: string;
}

interface EducationEntry {
  institution: string;
  degree: string;
  start: string;
  end: string;
  location?: string;
}

interface ResumeShape {
  summary: string;
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  education: EducationEntry[];
  skills: {
    languages: string[];
    frameworks: string[];
    architecture: string[];
    databases: string[];
    infra: string[];
    integrations: string[];
  };
}

const Resume: React.FC = () => {
  const { i18n, t } = useTranslation();
  const resume: ResumeShape =
    (data as Record<string, ResumeShape>)[i18n.language] ||
    (data as Record<string, ResumeShape>).en;

  const skillGroups = [
    { label: t('skills_languages'), items: resume.skills.languages },
    { label: t('skills_frameworks'), items: resume.skills.frameworks },
    { label: t('skills_architecture'), items: resume.skills.architecture },
    { label: t('skills_databases'), items: resume.skills.databases },
    { label: t('skills_infra'), items: resume.skills.infra },
    { label: t('skills_integrations'), items: resume.skills.integrations },
  ];

  return (
    <>
      <Seo
        title={`Paulo Adryell — ${t('resume')}`}
        description="Currículo de Paulo Adryell, desenvolvedor backend"
        url="https://www.adryell.com/resume"
        image="/assets/pp/paulo-2b.jpg"
        twitterCard="summary"
      />
      <div className={styles.container}>
        <div className={`horizon compact ${styles.header}`}>
          <div className="landscape" aria-hidden="true" />
          <div>
            <h1 className={styles.title}>{t('resume')}</h1>
            <p className={styles.subtitle}>Paulo Adryell · {t('profession')}</p>
          </div>
          <div className={`${styles.actions} noPrint`}>
            <a
              href="/paulo_adryell_ptbr.pdf"
              download="paulo_adryell_ptbr.pdf"
              className={styles.downloadBtn}
            >
              <FiDownload size={16} aria-hidden="true" />
              <span>{t('download_cv')}</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className={styles.printBtn}
            >
              <FiPrinter size={16} aria-hidden="true" />
              <span>{t('print_cv')}</span>
            </button>
          </div>
        </div>

        {/* Summary */}
        <section className={styles.summaryCard}>
          <h2 className={styles.sectionHeading}>{t('summary')}</h2>
          <p className={styles.summaryText}>{resume.summary}</p>
        </section>

        {/* Experience Timeline */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FiBriefcase size={18} aria-hidden="true" />
            <span>{t('experience')}</span>
          </h2>
          <div className={styles.timeline}>
            {resume.experience.map((exp) => (
              <article key={`${exp.company}-${exp.start}`} className={`${styles.timelineItem} scrollReveal`}>
                <div className={styles.timelineMarker} aria-hidden="true" />
                <div className={styles.entryCard}>
                  <div className={styles.entryHeader}>
                    <div>
                      <h3 className={styles.company}>{exp.company}</h3>
                      <div className={styles.role}>{exp.role}</div>
                    </div>
                    <span className={styles.metaBadge}>
                      {exp.start} – {exp.end}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </span>
                  </div>
                  <ul className={styles.bulletList}>
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Matrix */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <FiCode size={18} aria-hidden="true" />
            <span>{t('skills')}</span>
          </h2>
          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <div key={group.label} className={styles.skillCard}>
                <h3 className={styles.skillGroupTitle}>{group.label}</h3>
                <div className={styles.pillGroup}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.skillPill}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Projects */}
        <div className={styles.bottomGrid}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <FiBookOpen size={18} aria-hidden="true" />
              <span>{t('education')}</span>
            </h2>
            <div className={styles.stackList}>
              {resume.education.map((e, idx) => (
                <article key={idx} className={styles.entryCard}>
                  <h3 className={styles.company}>{e.institution}</h3>
                  <div className={styles.role}>{e.degree}</div>
                  <div className={styles.metaInline}>
                    {e.start} – {e.end} {e.location && `· ${e.location}`}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <FiFolder size={18} aria-hidden="true" />
              <span>{t('projects')}</span>
            </h2>
            <div className={styles.stackList}>
              {resume.projects.map((p, idx) => (
                <article key={idx} className={styles.entryCard}>
                  <div className={styles.entryHeader}>
                    <h3 className={styles.company}>{p.title}</h3>
                    {p.year && <span className={styles.metaBadge}>{p.year}</span>}
                  </div>
                  <p className={styles.projectDesc}>{p.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Resume;
