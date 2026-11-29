import { projects } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Projects.module.css';

const SECONDARY_DELAY_CLASSES = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

function getPreviewUrl(liveUrl) {
  if (!liveUrl) {
    return 'localhost:5173';
  }
  return liveUrl.replace(/^https?:\/\//, '');
}

function BrowserPreview({ project }) {
  return (
    <div className={styles.preview} aria-hidden="true">
      <div className={styles.previewChrome}>
        <div className={styles.dots}>
          <span className={`${styles.dot} ${styles.dotClose}`} />
          <span className={`${styles.dot} ${styles.dotMinimize}`} />
          <span className={`${styles.dot} ${styles.dotExpand}`} />
        </div>
        <div className={styles.addressBar}>
          <span className={styles.addressText}>{getPreviewUrl(project.live)}</span>
        </div>
        <span />
      </div>

      <div className={styles.previewBody}>
        <div className={styles.previewContent}>
          <span className={styles.previewMeta}>
            {project.number} &mdash; {project.subtitle}
          </span>
          <p className={styles.previewTitle}>{project.title}</p>
          <span className={styles.previewRule} />
        </div>
      </div>
    </div>
  );
}

function TechTags({ technologies }) {
  return (
    <ul className={styles.techList} aria-label="Technologies used">
      {technologies.map((tech) => (
        <li key={tech} className={styles.techTag}>
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className={styles.links}>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.link} ${styles.linkPrimary}`}
          aria-label={`View live demo of ${project.title} (opens in a new tab)`}
        >
          <span className={styles.linkText}>View Live</span>
          <span className={styles.linkArrow} aria-hidden="true">
            &rarr;
          </span>
        </a>
      )}

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
          aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}
        >
          <span className={styles.linkText}>Source Code</span>
          <span className={styles.linkArrow} aria-hidden="true">
            &rarr;
          </span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, isFeatured, delayClass }) {
  return (
    <div className={`${isFeatured ? styles.featuredWrapper : ''} reveal ${delayClass}`.trim()}>
      <article className={`${styles.card} ${isFeatured ? styles.featuredCard : ''}`.trim()}>
        <BrowserPreview project={project} />

        {isFeatured ? (
          <div className={styles.featuredBody}>
            <div className={styles.featuredIntro}>
              <span className={styles.number} aria-hidden="true">
                {project.number}
              </span>
              <span className={styles.subtitle}>{project.subtitle}</span>
              <h3 className={styles.title}>{project.title}</h3>
            </div>

            <div className={styles.featuredDetails}>
              <p className={styles.description}>{project.description}</p>
              <TechTags technologies={project.technologies} />
              <ProjectLinks project={project} />
            </div>
          </div>
        ) : (
          <div className={styles.cardBody}>
            <div className={styles.cardHeader}>
              <span className={styles.subtitle}>{project.subtitle}</span>
              <span className={styles.number} aria-hidden="true">
                {project.number}
              </span>
            </div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.cardFooter}>
              <TechTags technologies={project.technologies} />
              <ProjectLinks project={project} />
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

export default function Projects() {
  const revealRef = useReveal();

  if (!projects?.length) {
    return null;
  }

  const featuredProject = projects.find((project) => project.featured) ?? projects[0];
  const secondaryProjects = projects.filter((project) => project.id !== featuredProject.id);

  return (
    <section
      id="work"
      ref={revealRef}
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <header className={styles.header}>
          <span className="section-label reveal">Selected Work</span>
          <h2 id="projects-heading" className={`section-heading ${styles.heading} reveal reveal-delay-1`}>
            Featured Projects
          </h2>
        </header>

        <ProjectCard
          project={featuredProject}
          isFeatured
          delayClass="reveal-delay-2"
        />

        {secondaryProjects.length > 0 && (
          <div className={styles.grid}>
            {secondaryProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFeatured={false}
                delayClass={SECONDARY_DELAY_CLASSES[index % SECONDARY_DELAY_CLASSES.length]}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
