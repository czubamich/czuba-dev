import { useI18n } from '../i18n';
import type { SiteConfig } from '../config';
import ContactQr from './ContactQr';
import styles from './Contact.module.css';

type Cell = { label: string; value?: string; href?: string };

export default function Contact({ config }: { config: SiteConfig }) {
  const { t } = useI18n();
  const cells: Cell[] = [
    { label: t.contact.drawnBy, value: config.name },
    { label: t.footer.phone, value: config.phone, href: `tel:${config.phone?.replace(/\s+/g, '')}` },
    { label: t.contact.email, value: config.email, href: `mailto:${config.email}` },
    { label: t.contact.linkedin, value: config.linkedin, href: `https://linkedin.com/in/${config.linkedin}` },
    { label: t.contact.github, value: config.github, href: `https://github.com/${config.github}` },
    { label: t.hero.locationLabel, value: t.hero.location },
    { label: t.footer.taxId, value: config.companyTaxId },
    { label: t.footer.regon, value: config.companyRegon },
    { label: t.hero.specialtyLabel, value: t.hero.role },
  ];

  return (
    <section id="contact" className={styles.contact}>
      <h2>{t.contact.title}</h2>
      <p className={`lead ${styles.lead}`}>{t.contact.lead}</p>
      <a className={styles.mail} href={`mailto:${config.email}`}>
        {config.email}
      </a>
      <div className={styles.titleBlock}>
        <ContactQr config={config} />
        <dl className={styles.cells}>
          {cells
            .filter(({ value }) => value)
            .map(({ label, value, href }) => (
              <div key={label} className={styles.cell}>
                <dt>{label}</dt>
                <dd>
                  {href ? (
                    <a href={href} {...(href.startsWith('https') && { target: '_blank', rel: 'noreferrer' })}>
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
        </dl>
      </div>
    </section>
  );
}
