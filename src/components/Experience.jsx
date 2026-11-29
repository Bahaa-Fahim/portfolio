import { experience } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Experience.module.css';

/**
 * Editorial Experience section presenting teaching background
 * as supporting context with transferable engineering skills.
 */
function Experience() {
  const sectionRef = useReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={styles.experience}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <p className="section-label reveal">Experience</p>

        <h2
          id="experience-heading"
          className={`section-heading ${styles.heading} reveal reveal-delay-1`}
        >
          Professional Background
        </h2>

        <div className={styles.entries}>
          {experience.map((item, index) => {
            const skillsLabelId = `experience-skills-${index}`;

            return (
              <article
                key={`${item.company}-${item.period}`}
                className={styles.entry}
              >
                <div className={`${styles.meta} reveal reveal-delay-2`}>
                  <h3 className={styles.company}>{item.company}</h3>
                  <p className={styles.period}>{item.period}</p>
                  {item.location && (
                    <p className={styles.location}>{item.location}</p>
                  )}
                </div>

                <div className={styles.details}>
                  <div className="reveal reveal-delay-3">
                    <h4 className={styles.role}>{item.role}</h4>

                    {item.responsibilities?.length > 0 && (
                      <ul
                        className={styles.responsibilities}
                        aria-label="Key responsibilities"
                      >
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className={styles.responsibilityItem}
                          >
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {item.transferable?.length > 0 && (
                    <div
                      className={`${styles.transferable} reveal reveal-delay-4`}
                    >
                      <p id={skillsLabelId} className={styles.skillsLabel}>
                        Key Skills
                      </p>

                      <ul
                        className={styles.skillsList}
                        aria-labelledby={skillsLabelId}
                      >
                        {item.transferable.map((skill) => (
                          <li key={skill} className={styles.skillTag}>
                            {skill}
                          </li>
                        ))}
                      </ul>

                      <p className={styles.note}>
                        Transferable skills that strengthen my development
                        practice.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
