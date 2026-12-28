import { useMemo } from 'react';
import { encode } from 'uqr';
import type { SiteConfig } from '../config';
import { useI18n } from '../i18n';
import { qrPath } from '../lib/qr';
import { buildVCard, vCardFileName } from '../lib/vcard';
import styles from './ContactQr.module.css';

export default function ContactQr({ config }: { config: SiteConfig }) {
  const { t } = useI18n();
  const { size, path, href } = useMemo(() => {
    const card = buildVCard(config);
    const { size, data } = encode(card, { ecc: 'M', border: 0 });
    return { size, path: qrPath(data), href: `data:text/vcard;charset=utf-8,${encodeURIComponent(card)}` };
  }, [config]);

  return (
    <div className={styles.qr}>
      <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" role="img" aria-label={`${t.contact.qrAlt}: ${config.name}`}>
        <path d={path} />
      </svg>
      <div className={styles.side}>
        <p>{t.contact.qrHint}</p>
        <a className="button" href={href} download={vCardFileName(config.name)}>
          {t.contact.download}
        </a>
      </div>
    </div>
  );
}
