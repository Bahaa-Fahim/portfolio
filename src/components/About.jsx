import { personalInfo } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './About.module.css';

const details = [
  {
    label: 'Based in',
    value: personalInfo.location,
  },
  {
    label: 'Education',
    value: 'B.Sc. Computer Systems & Control Eng.',
  },
  {
    label: 'Focus',
    value: 'React.js & Modern Front-End',
  },
];

function About() {
  const sectionRef = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.about}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <p className="section-label section-label--light reveal">About</p>

        <h2 id="about-heading" className={`${styles.heading} reveal reveal-delay-1`}>
          Building interfaces that feel as good as they look.
        </h2>

        <div className={styles.grid}>
          <div className={`${styles.summaryBlock} reveal reveal-delay-2`}>
            <p className={styles.summary}>{personalInfo.summary}</p>
          </div>

          <dl className={`${styles.details} reveal reveal-delay-3`}>
            {details.map((item) => (
              <div key={item.label} className={styles.detailItem}>
                <dt className={styles.detailLabel}>{item.label}</dt>
                <dd className={styles.detailValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
