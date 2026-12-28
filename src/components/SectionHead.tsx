import styles from './SectionHead.module.css';

export default function SectionHead({ title, lead }: { title: string; lead: string }) {
  return (
    <header className={styles.head}>
      <h2>{title}</h2>
      <p className="lead">{lead}</p>
    </header>
  );
}
