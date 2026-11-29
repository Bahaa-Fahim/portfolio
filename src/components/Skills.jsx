import { skills } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Skills.module.css';

/**
 * Editorial Skills section displaying categorized technical competencies
 * in a responsive 4-column grid with staggered scroll-reveal animations.
 */
export default function Skills() {
  const sectionRef = useReveal();
  const categories = Object.entries(skills);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <header className={styles.header}>
          <p className="section-label reveal">Skills</p>
          <h2
            id="skills-heading"
            className={`section-heading ${styles.heading} reveal reveal-delay-1`}
          >
            Technical Toolkit
          </h2>
        </header>

        <ul className={styles.grid}>
          {categories.map(([key, category], index) => {
            const delayStep = (index % 4) + 1;
            const categoryNumber = String(index + 1).padStart(2, '0');

            return (
              <li
                key={key}
                className={`${styles.gridItem} reveal reveal-delay-${delayStep}`}
              >
                <article className={styles.card}>
                  <header className={styles.cardHeader}>
                    <h3 className={styles.categoryLabel}>{category.label}</h3>
                    <span className={styles.categoryIndex} aria-hidden="true">
                      {categoryNumber}
                    </span>
                  </header>

                  <ul
                    className={styles.tagList}
                    aria-label={`${category.label} skills`}
                  >
                    {category.items.map((item) => (
                      <li key={item} className={styles.tag}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
