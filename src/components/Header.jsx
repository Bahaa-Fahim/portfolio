import { useState, useEffect, useRef, useCallback } from 'react';
import { navLinks } from '../data/portfolio';
import styles from './Header.module.css';

/**
 * Fixed editorial header with scroll backdrop, active section tracking,
 * and full-screen dark mobile navigation overlay.
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    let rafId = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY > 50 && scrollY + winHeight >= docHeight - 32) {
        const lastVisibleSection = [...sectionIds]
          .reverse()
          .find((id) => {
            const el = document.getElementById(id);
            return el && el.getBoundingClientRect().top < winHeight;
          });

        if (lastVisibleSection) {
          setActiveSection(lastVisibleSection);
          return;
        }
      }

      const triggerOffset = 140;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (el.getBoundingClientRect().top <= triggerOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 769px)');
    const handleViewportChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleViewportChange);
    };
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleLogoClick = useCallback(() => {
    if (isMenuOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      setIsMenuOpen(false);
    }
  }, [isMenuOpen]);

  const handleMobileLinkClick = useCallback((event, href) => {
    event.preventDefault();
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setIsMenuOpen(false);

    const targetEl = document.getElementById(href.slice(1));
    if (targetEl) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', href);
    }
  }, []);

  const headerClassName = [
    styles.header,
    isScrolled ? styles.scrolled : '',
    isMenuOpen ? styles.menuOpen : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClassName} role="banner">
        <div className={styles.container}>
          <a
            href="#"
            className={styles.logo}
            aria-label="Bahaa Fahim — Back to top"
            onClick={handleLogoClick}
          >
            BF
          </a>

          <nav className={styles.nav} role="navigation" aria-label="Main navigation">
            <ul className={styles.navList}>
              {navLinks.map(({ label, href }) => {
                const sectionId = href.slice(1);
                const isActive = activeSection === sectionId;

                return (
                  <li key={href}>
                    <a
                      href={href}
                      className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={hamburgerRef}
            type="button"
            className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ''}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className={styles.hamburgerLine} aria-hidden="true" />
            <span className={styles.hamburgerLine} aria-hidden="true" />
            <span className={styles.hamburgerLine} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className={`${styles.mobileOverlay} ${isMenuOpen ? styles.mobileOverlayOpen : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileNavList}>
            {navLinks.map(({ label, href }, index) => {
              const sectionId = href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <li
                  key={href}
                  className={styles.mobileNavItem}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 45 + 80}ms` : '0ms',
                  }}
                >
                  <a
                    href={href}
                    className={`${styles.mobileNavLink} ${
                      isActive ? styles.mobileNavLinkActive : ''
                    }`}
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => handleMobileLinkClick(event, href)}
                  >
                    <span className={styles.mobileIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Header;
