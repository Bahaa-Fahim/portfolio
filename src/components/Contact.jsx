import { personalInfo } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import styles from './Contact.module.css';

function EmailIcon({ className }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GitHubIcon({ className }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function ArrowUpRightIcon({ className, size = 18 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const formatDisplayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '');

const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: personalInfo.github,
    displayValue: formatDisplayUrl(personalInfo.github),
    Icon: GitHubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: personalInfo.linkedin,
    displayValue: formatDisplayUrl(personalInfo.linkedin),
    Icon: LinkedInIcon,
  },
];

export default function Contact() {
  const sectionRef = useReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={`container container--narrow ${styles.content}`}>
        <p className={`section-label reveal ${styles.label}`}>Contact</p>

        <h2
          id="contact-heading"
          className={`reveal reveal-delay-1 ${styles.heading}`}
        >
          Let&apos;s Work Together
        </h2>

        <p className={`reveal reveal-delay-2 ${styles.subtext}`}>
          Currently open to front-end developer opportunities. Let&apos;s build
          something great.
        </p>

        <div className={`reveal reveal-delay-3 ${styles.primaryCta}`}>
          <span className={styles.methodLabel}>
            <EmailIcon className={styles.methodIcon} />
            <span>Email</span>
          </span>
          <a
            href={`mailto:${personalInfo.email}`}
            className={styles.emailLink}
          >
            <span>{personalInfo.email}</span>
            <ArrowUpRightIcon className={styles.emailArrow} size={20} />
          </a>
        </div>

        <div className={`reveal reveal-delay-4 ${styles.socialRow}`}>
          {socialLinks.map(({ id, label, href, displayValue, Icon }) => (
            <div key={id} className={styles.socialItem}>
              <span className={styles.methodLabel}>
                <Icon className={styles.methodIcon} />
                <span>{label}</span>
              </span>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span>{displayValue}</span>
                <ArrowUpRightIcon className={styles.socialArrow} size={14} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
