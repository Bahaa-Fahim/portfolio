import { personalInfo } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Hero.module.css';

/**
 * Editorial full-viewport Hero section presenting identity, role,
 * value proposition, primary calls to action, location, and scroll cue.
 */
function Hero() {
  const revealRef = useReveal({ threshold: 0.01, rootMargin: '0px' });

  return (
    <section
      id="hero"
      ref={revealRef}
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={styles.decor} aria-hidden="true">
        <div className={styles.decorCircle} />
        <div className={styles.decorLine} />
      </div>

      <div className={`container ${styles.inner}`}>
        <h1 id="hero-heading" className={`${styles.name} reveal`}>
          {personalInfo.name}
        </h1>

        <p className={`${styles.role} reveal reveal-delay-1`}>
          {personalInfo.role}
        </p>

        <p className={`${styles.intro} reveal reveal-delay-2`}>
          Focused on building responsive, user-friendly, and high-performance
          web applications with clean, maintainable code.
        </p>

        <div className={`${styles.actions} reveal reveal-delay-3`}>
          <a href="#work" className={styles.primaryCta}>
            View Selected Work
          </a>

          <a href="#contact" className={styles.secondaryCta}>
            <span>Get in Touch</span>
            <svg
              className={styles.ctaArrow}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3.5 8h9" />
              <path d="M9 4.5 12.5 8 9 11.5" />
            </svg>
          </a>
        </div>
      </div>

      <div className={`container ${styles.metaBar}`}>
        <p
          className={`${styles.location} reveal reveal-delay-4`}
          aria-label={`Based in ${personalInfo.location}`}
        >
          <span className={styles.locationDot} aria-hidden="true" />
          <span>{personalInfo.location}</span>
        </p>
      </div>

      <div className={styles.scrollWrapper}>
        <a
          href="#about"
          className={`${styles.scrollIndicator} reveal reveal-delay-4`}
          aria-label="Scroll to about section"
        >
          <span className={styles.scrollDot} aria-hidden="true" />
          <span className={styles.scrollLine} aria-hidden="true" />
          <svg
            className={styles.scrollChevron}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default Hero;
