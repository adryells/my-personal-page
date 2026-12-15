import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiCpu,
  FiDatabase,
  FiExternalLink,
  FiFileText,
  FiMail,
  FiServer,
  FiZap,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import Seo from '../components/Seo';
import SocialArea from '../components/SocialArea';
import resumeData from '../services/resumeData.json';
import projectsData from '../services/projectsData.json';
import styles from './Home.module.css';

interface ExperienceItem {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
}

interface ProjectItem {
  hidden?: boolean;
  title: string;
  overview: string;
  technologies?: string;
  projectLink?: string;
  codeLink?: string;
}

const Home = () => {
  const { t, i18n } = useTranslation();
  const [copied, setCopied] = useState(false);
  const lang = (i18n.language in resumeData ? i18n.language : 'en') as keyof typeof resumeData;
  const latestExp: ExperienceItem[] = resumeData[lang].experience.slice(0, 2);
  const featuredProjects: ProjectItem[] = (projectsData[lang] as ProjectItem[])
    .filter((p) => !p.hidden)
    .slice(0, 2);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('adryellpaulo@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const notes = [
    { tag: t('note_1_tag'), title: t('note_1_title'), desc: t('note_1_desc') },
    { tag: t('note_2_tag'), title: t('note_2_title'), desc: t('note_2_desc') },
    { tag: t('note_3_tag'), title: t('note_3_title'), desc: t('note_3_desc') },
  ];

  const stats = [
    { label: t('stat_exp_label'), value: t('stat_exp_value') },
    { label: t('stat_stack_label'), value: t('stat_stack_value') },
    { label: t('stat_data_label'), value: t('stat_data_value') },
    { label: t('stat_infra_label'), value: t('stat_infra_value') },
  ];

  const pillars = [
    { icon: FiCpu, title: t('pillar_async_title'), desc: t('pillar_async_desc') },
    { icon: FiZap, title: t('pillar_cache_title'), desc: t('pillar_cache_desc') },
    { icon: FiDatabase, title: t('pillar_api_title'), desc: t('pillar_api_desc') },
    { icon: FiServer, title: t('pillar_obs_title'), desc: t('pillar_obs_desc') },
  ];

  return (
    <>
      <Seo
        title={`Paulo Adryell — ${t('home')}`}
        description="Personal page of Paulo Adryell, backend developer"
        url="https://www.adryell.com/"
        image="/assets/pp/paulo-2b.jpg"
        twitterCard="summary_large_image"
        twitterCreator="@adryells"
        ldJson={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Paulo Adryell',
          url: 'https://www.adryell.com',
          sameAs: [
            'https://github.com/adryells',
            'https://www.linkedin.com/in/pauloadryell/',
          ],
          jobTitle: 'Backend Developer',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Caxias',
            addressRegion: 'MA',
            addressCountry: 'BR',
          },
        }}
      />

      <div className={styles.page}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{t('availability_badge')}</span>
            </div>

            <h1 className={styles.heroTitle}>Paulo Adryell</h1>
            <p className={styles.heroRole}>{t('profession')}</p>
            <p className={styles.heroTagline}>{t('hero_tagline')}</p>

            <div className={styles.ctaRow}>
              <a
                href="mailto:adryellpaulo@gmail.com"
                className={styles.primaryBtn}
                aria-label="Send email to Paulo Adryell"
              >
                <FiMail size={16} aria-hidden="true" />
                <span>{t('contact_me')}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.secondaryBtn}
                aria-label="Copy email address adryellpaulo@gmail.com"
              >
                {copied ? <FiCheck size={16} aria-hidden="true" /> : <FiCopy size={16} aria-hidden="true" />}
                <span>{copied ? t('email_copied') : t('copy_email')}</span>
              </button>
              <Link to="/resume" className={styles.secondaryBtn}>
                <FiFileText size={16} aria-hidden="true" />
                <span>{t('resume')}</span>
              </Link>
              <a
                href="https://github.com/adryells?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                <FaGithub size={16} aria-hidden="true" />
                <span>{t('view_github')}</span>
              </a>
            </div>

            <div className={styles.socialWrapper}>
              <SocialArea />
            </div>
          </div>

          <aside className={styles.profileCard} aria-label="Developer profile summary">
            <div className={styles.cardTopBar}>
              <div className={styles.windowDots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className={styles.terminalTitle}>~/whoami</span>
            </div>

            <div className={styles.profileHeader}>
              <img
                src="/assets/pp/paulo-2b.jpg"
                srcSet="/assets/pp/paulo-2b.webp 1x, /assets/pp/paulo-2b.jpg 2x"
                alt="Paulo Adryell"
                className={styles.profileImage}
                width="96"
                height="96"
              />
              <div>
                <div className={styles.profileHandle}>@adryells</div>
                <div className={styles.profileMeta}>Python · Java · TypeScript</div>
              </div>
            </div>

            <div className={styles.statsGrid}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.statCell}>
                  <span className={styles.statLabel}>{stat.label}</span>
                  <strong className={styles.statValue}>{stat.value}</strong>
                </div>
              ))}
            </div>
          </aside>
        </section>

        {/* Engineering Pillars */}
        <section className={`${styles.section} scrollReveal`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('pillars_heading')}</h2>
            <p className={styles.sectionSubtitle}>{t('pillars_subheading')}</p>
          </div>
          <div className={styles.pillarsGrid}>
            {pillars.map(({ icon: Icon, title, desc }) => (
              <article key={title} className={styles.pillarCard}>
                <div className={styles.pillarIcon}>
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className={styles.pillarTitle}>{title}</h3>
                <p className={styles.pillarDesc}>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* About Me */}
        <section className={`${styles.section} scrollReveal`}>
          <div className={styles.aboutCard}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{t('about_heading')}</h2>
            </div>
            <div className={styles.aboutColumns}>
              <p className={styles.aboutText}>{t('text_1')}</p>
              <p className={styles.aboutText}>{t('text_2')}</p>
            </div>
          </div>
        </section>

        {/* Architecture & Engineering Notes */}
        <section className={`${styles.section} scrollReveal`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('notes_heading')}</h2>
            <p className={styles.sectionSubtitle}>{t('notes_subheading')}</p>
          </div>
          <div className={styles.notesGrid}>
            {notes.map((note) => (
              <article key={note.title} className={styles.noteCard}>
                <span className={styles.noteTag}>{note.tag}</span>
                <h3 className={styles.pillarTitle}>{note.title}</h3>
                <p className={styles.pillarDesc}>{note.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Selected Experience & Projects */}
        <section className={`${styles.section} scrollReveal`}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>{t('featured_work_heading')}</h2>
            <div className={styles.quickLinks}>
              <Link to="/projects" className={styles.textLink}>
                <span>{t('view_all_projects')}</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/resume" className={styles.textLink}>
                <span>{t('view_full_resume')}</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.splitGrid}>
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>{t('experience')}</h3>
              <div className={styles.expList}>
                {latestExp.map((exp) => (
                  <div key={exp.company} className={styles.expItem}>
                    <div className={styles.expTop}>
                      <strong>{exp.company}</strong>
                      <span className={styles.expDate}>
                        {exp.start} — {exp.end}
                      </span>
                    </div>
                    <div className={styles.expRole}>
                      {exp.role} {exp.location ? `· ${exp.location}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>{t('projects')}</h3>
              <div className={styles.expList}>
                {featuredProjects.map((proj) => (
                  <div key={proj.title} className={styles.expItem}>
                    <div className={styles.expTop}>
                      <strong>{proj.title}</strong>
                      <div className={styles.projIcons}>
                        {proj.projectLink && (
                          <a
                            href={proj.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${proj.title} live`}
                            className={styles.miniLink}
                          >
                            <FiExternalLink size={15} aria-hidden="true" />
                          </a>
                        )}
                        {proj.codeLink && (
                          <a
                            href={proj.codeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${proj.title} code`}
                            className={styles.miniLink}
                          >
                            <FaGithub size={15} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className={styles.projSnippet}>{proj.overview}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
