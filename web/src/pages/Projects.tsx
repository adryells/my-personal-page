import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiExternalLink, FiLayers, FiServer, FiUsers } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import data from '../services/projectsData.json';
import Seo from '../components/Seo';
import styles from './Projects.module.css';

interface Project {
  hidden?: boolean;
  comingSoon?: boolean;
  previewUnavailable?: boolean;
  title: string;
  overview: string;
  image: string;
  imageAlt: string;
  visualType: 'site' | 'video' | 'diagram' | 'concept';
  technologies?: string;
  functionalities?: string;
  hosting?: string;
  projectLink?: string;
  codeLink?: string;
  contributors?: Array<{ name: string; url: string }>;
}

interface ProjectFilter {
  key: string;
  labelKey?: string;
  match: readonly string[] | null;
}

const FILTERS: ProjectFilter[] = [
  { key: 'all', match: null },
  { key: 'Web', labelKey: 'filter_web', match: ['website', 'web', 'landing', 'react', 'vite', 'next.js'] },
  { key: 'Python', match: ['python', 'fastapi', 'django'] },
  { key: 'Java', match: ['java', 'spring'] },
  { key: 'TypeScript / React', match: ['typescript', 'react', 'vite'] },
] as const;

const Projects: React.FC = () => {
  const { i18n, t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const projects: Project[] = useMemo(() => {
    const list = (data as Record<string, Project[]>)[i18n.language] || (data as Record<string, Project[]>).en;
    return list.filter((p) => !p.hidden);
  }, [i18n.language]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    const filterObj = FILTERS.find((f) => f.key === activeFilter);
    if (!filterObj || filterObj.match === null) return projects;
    const matches = filterObj.match;
    return projects.filter((p) => {
      const tech = (p.technologies || '').toLowerCase();
      return matches.some((kw) => tech.includes(kw));
    });
  }, [projects, activeFilter]);

  return (
    <>
      <Seo
        title={`Paulo Adryell — ${t('projects')}`}
        description="List of projects built by Paulo Adryell"
        url="https://www.adryell.com/projects"
        twitterCard="summary"
      />
      <div className={styles.container}>
        <div className={`horizon compact ${styles.pageHeader}`}>
          <div className="landscape" aria-hidden="true" />
          <div>
            <p className={styles.eyebrow}>{t('projects_eyebrow')}</p>
            <h1 className={styles.title}>{t('projects')}</h1>
            <p className={styles.subtitle}>{t('projects_subtitle')}</p>
          </div>
          <div className={styles.filterBar} role="group" aria-label={t('filter_aria')}>
            {FILTERS.map((f) => {
              const isSelected = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  aria-pressed={isSelected}
                  className={`${styles.filterBtn} ${isSelected ? styles.filterActive : ''}`}
                >
                  {f.key === 'all' ? t('filter_all') : f.labelKey ? t(f.labelKey) : f.key}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.grid}>
          {filteredProjects.map((p, idx) => {
            const techList = p.technologies
              ? p.technologies.split(',').map((item) => item.trim()).filter(Boolean)
              : [];
            const isFeatured = activeFilter === 'all' && idx === 0;

            return (
              <article key={p.title} className={`${styles.card} scrollReveal`}>
                <div className={styles.visualFrame}>
                  <img
                    className={styles.projectImage}
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.visualBadge}>{t(`project_visual_${p.visualType}`)}</span>
                </div>

                <div className={styles.cardContent}>
                  <div className={styles.cardTop}>
                    <div className={styles.cardTitleRow}>
                      <h2 className={styles.cardTitle}>{p.title}</h2>
                      {isFeatured && <span className={styles.featuredBadge}>{t('featured_badge')}</span>}
                      {p.comingSoon && <span className={styles.comingSoonBadge}>{t('coming_soon_badge')}</span>}
                      {p.previewUnavailable && <span className={styles.offlineBadge}>{t('preview_unavailable_badge')}</span>}
                    </div>
                    <p className={styles.overview}>{p.overview}</p>
                  </div>

                  {techList.length > 0 && (
                    <div className={styles.techList} aria-label={t('usedTech')}>
                      {techList.map((tech) => (
                        <span key={tech} className={styles.techPill}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className={styles.metaList}>
                    {p.functionalities && (
                      <div className={styles.metaItem}>
                        <FiLayers size={14} aria-hidden="true" />
                        <span>
                          <strong>{t('functionalities')}:</strong> {p.functionalities}
                        </span>
                      </div>
                    )}
                    {p.hosting && (
                      <div className={styles.metaItem}>
                        <FiServer size={14} aria-hidden="true" />
                        <span>
                          <strong>{t('hosting')}:</strong> {p.hosting}
                        </span>
                      </div>
                    )}
                    {p.contributors && p.contributors.length > 0 && (
                      <div className={styles.metaItem}>
                        <FiUsers size={14} aria-hidden="true" />
                        <span>
                          <strong>{t('contributors')}:</strong>{' '}
                          {p.contributors.map((c, i) => (
                            <span key={c.name}>
                              <a href={c.url} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                                {c.name}
                              </a>
                              {i < p.contributors!.length - 1 && ', '}
                            </span>
                          ))}
                        </span>
                      </div>
                    )}
                  </div>

                  {(p.projectLink || p.codeLink) && (
                    <div className={styles.cardActions}>
                      {p.projectLink && (
                        <a
                          href={p.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionPrimary}
                        >
                          <FiExternalLink size={15} aria-hidden="true" />
                          <span>{t('projectLink')}</span>
                        </a>
                      )}
                      {p.codeLink && (
                        <a
                          href={p.codeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionSecondary}
                        >
                          <FaGithub size={15} aria-hidden="true" />
                          <span>{t('codeLink')}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Projects;
