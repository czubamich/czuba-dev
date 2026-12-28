import { useRef } from 'react';
import { useActiveChild } from '../hooks/useActiveChild';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useI18n } from '../i18n';
import ProcessScene from './scenes/ProcessScene';
import SectionHead from './SectionHead';
import styles from './Process.module.css';

const STEP_ORDER = ['talk', 'estimate', 'build', 'deploy'] as const;

export default function Process() {
  const { t } = useI18n();
  const stepsRef = useRef<HTMLOListElement>(null);
  // On phones the drawing covers the top half, so a step becomes active lower on the screen.
  const stacked = useMediaQuery('(max-width: 860px)');
  const active = useActiveChild(stepsRef, stacked ? 75 : 55);

  return (
    <section id="process" className={styles.process}>
      <SectionHead title={t.process.title} lead={t.process.lead} />
      <div className={styles.columns}>
        <ol ref={stepsRef} className={styles.steps}>
          {STEP_ORDER.map((key, i) => (
            <li key={key} className={`${styles.step} ${i === active ? styles.active : ''}`}>
              <h3>
                {i + 1}. {t.process.items[key].title}
              </h3>
              <p>{t.process.items[key].description}</p>
            </li>
          ))}
        </ol>
        <div className={styles.stage}>
          <div className={styles.pinned}>
            <ProcessScene step={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
