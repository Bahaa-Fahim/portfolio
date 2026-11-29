import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <p className={styles.credit}>Designed &amp; Built by Bahaa Fahim</p>
        <p className={styles.copyright}>&copy; 2025 — All rights reserved.</p>
      </div>
    </footer>
  );
}
