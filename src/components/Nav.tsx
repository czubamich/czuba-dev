import { useI18n } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Nav.module.css';

export default function Nav() {
  const { t } = useI18n();
  return (
    <nav className={styles.nav}>
      <a href="#hero" className={styles.brand}>
        czuba.dev
      </a>
      <div className={styles.links}>
        <a className={styles.section} href="#about">{t.nav.about}</a>
        <a className={styles.section} href="#offer">{t.nav.offer}</a>
        <a className={styles.section} href="#process">{t.nav.process}</a>
        <a className={styles.section} href="#stack">{t.nav.stack}</a>
        <a href="#contact">{t.nav.contact}</a>
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
