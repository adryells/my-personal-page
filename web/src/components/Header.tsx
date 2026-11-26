import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { FiSun, FiMoon } from 'react-icons/fi';
import LanguageSelector from './LanguageSelector';
import { useTheme } from '../services/themeContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', label: t('home') },
    { path: '/projects', label: t('projects') },
    { path: '/resume', label: t('resume') },
  ];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (location.pathname === path) return;

    const focusHeading = () => {
      requestAnimationFrame(() => {
        const heading = document.querySelector('main h1') as HTMLElement | null;
        if (heading) {
          if (!heading.hasAttribute('tabindex')) {
            heading.setAttribute('tabindex', '-1');
          }
          heading.focus({ preventScroll: true });
        }
      });
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!docWithVT.startViewTransition) {
      navigate(path);
      focusHeading();
      return;
    }

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => {
        navigate(path);
      });
    });
    transition.finished.finally(focusHeading);
  };

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.header}>
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className={styles.brand}
          aria-label="Paulo Adryell — Home"
        >
          <span className={styles.brandDot} aria-hidden="true" />
          <span className={styles.brandText}>adryell.com</span>
        </a>

        <nav className={styles.nav} role="navigation" aria-label="Main menu">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={toggleDarkMode}
            className={styles.iconButton}
            aria-pressed={darkMode}
            aria-label={darkMode ? t('light_mode') : t('dark_mode')}
            title={darkMode ? t('light_mode') : t('dark_mode')}
          >
            {darkMode ? <FiSun size={16} aria-hidden="true" /> : <FiMoon size={16} aria-hidden="true" />}
          </button>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Header;
