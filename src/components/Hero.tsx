import { useI18n } from '../i18n';
import type { SiteConfig } from '../config';
import { yearsOfExperience } from '../lib/years';
import SystemScene from './scenes/SystemScene';
import styles from './Hero.module.css';

export default function Hero({ config }: { config: SiteConfig }) {
  const { t, plural } = useI18n();

  return (
    <section id="hero" className={styles.hero}>
      <h1 className={styles.name}>
        {config.name.split(' ').map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
      <SystemScene className={styles.scene} />
      <div className={styles.bottom}>
        <div className={styles.pitch}>
          <p>{t.hero.tagline}</p>
          <div className={styles.buttons}>
            <a className="button button-accent" href="#contact">
              {t.hero.ctaContact}
            </a>
            <a
              className="button"
              href={`https://linkedin.com/in/${config.linkedin}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.hero.ctaLinkedin}
            </a>
          </div>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>{t.hero.specialtyLabel}</dt>
            <dd>{t.hero.role}</dd>
          </div>
          <div>
            <dt>{t.hero.experienceLabel}</dt>
            <dd>{plural(yearsOfExperience(config.careerStartYear), t.hero.years)}</dd>
          </div>
          <div>
            <dt>{t.hero.locationLabel}</dt>
            <dd>{t.hero.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
