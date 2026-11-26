import React from 'react';
import { useTranslation } from 'react-i18next';
import SocialArea from './SocialArea';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.brand}>~/adryell.com</span>
          <span className={styles.meta}>
            © {year} {t('footer_rights')} · {t('footer_built')}
          </span>
        </div>
        <SocialArea />
      </div>
    </footer>
  );
};

export default Footer;
