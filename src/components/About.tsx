import { useRef } from 'react';
import type { SiteConfig } from '../config';
import { useInView } from '../hooks/useInView';
import { useI18n } from '../i18n';
import { yearsOfExperience } from '../lib/years';
import styles from './About.module.css';

export default function About({ config }: { config: SiteConfig }) {
  const { t, plural } = useI18n();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { seen } = useInView(timelineRef);
  const years = yearsOfExperience(config.careerStartYear);

  return (
    <section id="about" className={styles.about}>
      <h2>{t.about.title}</h2>
      <div className={styles.body}>
        <p className={styles.intro}>{t.about.p1}</p>
        <p className="lead">{t.about.p2}</p>
      </div>
      <div ref={timelineRef} className={`${styles.timeline} ${seen ? '' : styles.blank}`}>
        <span>{config.careerStartYear}</span>
        <i aria-hidden="true" />
        <span>{plural(years, t.hero.yearsExp)}</span>
        <i aria-hidden="true" />
        <span>{new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
