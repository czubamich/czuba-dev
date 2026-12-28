import { useI18n } from '../i18n';
import { OFFER_SCENES } from './scenes/OfferScenes';
import SectionHead from './SectionHead';
import styles from './Offer.module.css';

const ITEM_ORDER = ['b2b', 'project', 'ai'] as const;

export default function Offer() {
  const { t } = useI18n();
  return (
    <section id="offer" className={styles.offer}>
      <SectionHead title={t.offer.title} lead={t.offer.lead} />
      <ul className={styles.list}>
        {ITEM_ORDER.map((key) => {
          const Scene = OFFER_SCENES[key];
          return (
            <li key={key} className={styles.item}>
              <Scene />
              <h3>{t.offer.items[key].title}</h3>
              <p>{t.offer.items[key].description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
