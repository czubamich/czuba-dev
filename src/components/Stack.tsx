import { useState } from 'react';
import { useI18n } from '../i18n';
import { stack, type StackGroup } from '../data/stack';
import StackScene from './scenes/StackScene';
import SectionHead from './SectionHead';
import styles from './Stack.module.css';

/** Top layer first, matching the drawing. */
const LAYERS: StackGroup[] = ['frontend', 'backend', 'ai', 'data', 'cloud'];

export default function Stack() {
  const { t } = useI18n();
  const [active, setActive] = useState<StackGroup | null>(null);

  return (
    <section id="stack" className={styles.stack}>
      <SectionHead title={t.stack.title} lead={t.stack.lead} />
      <div className={styles.columns}>
        <StackScene layers={LAYERS} active={active} onActivate={setActive} />
        <ul>
          {LAYERS.map((key) => (
            <li
              key={key}
              className={`${styles.row} ${key === active ? styles.active : ''}`}
              onMouseEnter={() => setActive(key)}
              onMouseLeave={() => setActive(null)}
            >
              <h3>{t.stack.groups[key]}</h3>
              <ul className={styles.items}>
                {stack[key].map((item) => (
                  <li key={item}>
                    {item}
                    {item === 'GCP' && (
                      <>
                        {' '}
                        (<abbr title={t.stack.exPcaTitle}>{t.stack.exPca}</abbr>)
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
