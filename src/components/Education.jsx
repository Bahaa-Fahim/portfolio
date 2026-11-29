import { education, training } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Education.module.css';

function renderInstitution(institution) {
  const separator = ' — ';
  if (!institution.includes(separator)) {
    return institution;
  }

  const [university, ...rest] = institution.split(separator);
  const faculty = rest.join(separator);

  return (
    <>
      {university}
      <span className={styles.institutionDash}>{separator}</span>
      <span className={styles.faculty}>{faculty}</span>
    </>
  );
}

function Education() {
  const revealRef = useReveal();

  return (
    <section
      id="education"
      ref={revealRef}
      className={styles.education}
      aria-labelledby="education-heading"
    >
      <div className="container">
        <p className="section-label section-label--light reveal">Education</p>

        <h2
          id="education-heading"
          className={`section-heading ${styles.heading} reveal reveal-delay-1`}
        >
          Education &amp; Training
        </h2>

        <div className={styles.degreeList}>
          {education.map((edu) => (
            <article
              key={`${edu.institution}-${edu.period}`}
              className={`${styles.degreeItem} reveal reveal-delay-2`}
            >
              <div className={styles.degreeMeta}>
                <span className={styles.period}>{edu.period}</span>
                {edu.note && <span className={styles.degreeBadge}>{edu.note}</span>}
              </div>

              <div className={styles.degreeContent}>
                <h3 className={styles.institution}>
                  {renderInstitution(edu.institution)}
                </h3>
                <p className={styles.degreeField}>
                  {edu.degree} in {edu.field}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className={`${styles.divider} reveal reveal-delay-2`} aria-hidden="true" />

        <div className={styles.trainingSection}>
          <h3 className={`${styles.trainingSubheading} reveal reveal-delay-2`}>
            Professional Training
          </h3>

          <ul className={styles.trainingGrid}>
            {training.map((item, index) => {
              const isCompleted = item.status === 'Completed';
              const badgeLabel = isCompleted ? 'Completed' : 'In Progress';
              const delayClass = `reveal-delay-${Math.min(index + 3, 4)}`;

              return (
                <li
                  key={item.title}
                  className={`${styles.trainingGridItem} reveal ${delayClass}`}
                >
                  <article className={styles.trainingCard}>
                    <div className={styles.cardHeader}>
                      <span className={styles.trainingInstitution}>
                        {item.institution}
                      </span>

                      <span
                        className={`${styles.badge} ${
                          isCompleted
                            ? styles.badgeCompleted
                            : styles.badgeInProgress
                        }`}
                        aria-label={`Status: ${item.status}`}
                      >
                        {isCompleted ? (
                          <svg
                            className={styles.checkIcon}
                            width="12"
                            height="12"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M13.3334 4L6.00002 11.3333L2.66669 8"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <span className={styles.statusDot} aria-hidden="true" />
                        )}
                        {badgeLabel}
                      </span>
                    </div>

                    <h4 className={styles.trainingTitle}>{item.title}</h4>
                    <p className={styles.trainingDescription}>{item.description}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Education;
