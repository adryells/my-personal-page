import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';
import styles from './SocialArea.module.css';

interface SocialAreaProps {
  className?: string;
}

const LINKS = [
  { href: 'https://github.com/adryells', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/pauloadryell/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'mailto:adryellpaulo@gmail.com', label: 'Email', icon: FaEnvelope },
  { href: 'https://www.instagram.com/adryell.sh/', label: 'Instagram', icon: FaInstagram },
];

const SocialArea: React.FC<SocialAreaProps> = ({ className }) => {
  return (
    <ul className={`${styles.socialArea} ${className || ''}`}>
      {LINKS.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={label}
            title={label}
            className={styles.socialLink}
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialArea;
