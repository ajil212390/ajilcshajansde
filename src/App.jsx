import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Home,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Phone,
  Plus,
  Send,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  FLAGSHIP_MOBILE_PROJECTS,
  MARQUEE_TECH,
  PROFILE,
  SELECTED_PROJECTS,
  SKILLS,
} from './data/profile';
import AjilLogo, { LogoVideoMark } from './components/AjilLogo';
import IntroSplash from './components/IntroSplash';
import TechIcon from './components/TechIcon';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 });
  const [scrollPct, setScrollPct] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [expandedProject, setExpandedProject] = useState('product-finder');
  const [activeSection, setActiveSection] = useState('top');
  const [lightboxProject, setLightboxProject] = useState(null);
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(
    () => typeof window === 'undefined' || new URLSearchParams(window.location.search).get('nointro') !== '1'
  );
  const [introRevealing, setIntroRevealing] = useState(false);
  const heroReady = !showIntro || introRevealing;
  const [navBubble, setNavBubble] = useState({ left: 0, width: 0, visible: false });
  const [navHidden, setNavHidden] = useState(false);
  const [mobileProjTab, setMobileProjTab] = useState({
    'product-finder': 'about',
    'van-sales': 'about',
  });
  const [aiDeckIdx, setAiDeckIdx] = useState(0);
  const [mobileSkillIdx, setMobileSkillIdx] = useState(0);
  const [expandedExpIdx, setExpandedExpIdx] = useState(0);
  const navRefs = useRef({});
  const aiDeckRef = useRef(null);
  const navLockUntilRef = useRef(0);
  const scrollStopTimerRef = useRef(null);

  const syncDeckIdx = (el, setter, count) => {
    if (!el || !el.firstElementChild) return;
    const cardW = el.firstElementChild.getBoundingClientRect().width + 14;
    if (cardW <= 0) return;
    const idx = Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / cardW)));
    setter(idx);
  };

  const scrollDeckTo = (ref, idx) => {
    const el = ref.current;
    if (!el || !el.firstElementChild) return;
    const cardW = el.firstElementChild.getBoundingClientRect().width + 14;
    el.scrollTo({ left: idx * cardW, behavior: 'smooth' });
  };

  // Cursor radial spotlight tracking
  useEffect(() => {
    const onMove = (e) => {
      const x = Math.round((e.clientX / Math.max(1, window.innerWidth)) * 100);
      const y = Math.round((e.clientY / Math.max(1, window.innerHeight)) * 100);
      setMousePos({ x, y });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Scroll reading progress bar + classic auto-hide navbar while scrolling
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);

      if (window.scrollY > 40) {
        setNavHidden(true);
        if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = setTimeout(() => {
          setNavHidden(false);
        }, 230);
      } else {
        if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
        setNavHidden(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
    };
  }, []);

  // Kinetic hero role ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-bw');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '60px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Deterministic scroll-spy for desktop pill nav and mobile thumb-dock
  useEffect(() => {
    const ordered = ['projects', 'experience', 'ai-work', 'skills', 'education', 'achievements', 'contact'];
    const computeActive = () => {
      if (Date.now() < navLockUntilRef.current) return;
      const doc = document.documentElement;
      if (window.scrollY < 120) {
        setActiveSection('top');
        return;
      }
      const contactEl = document.getElementById('contact');
      if (
        window.scrollY + window.innerHeight >= doc.scrollHeight - 110 ||
        (contactEl && contactEl.getBoundingClientRect().top <= window.innerHeight * 0.65)
      ) {
        setActiveSection('contact');
        return;
      }
      const cutoff = window.innerHeight * 0.44;
      let current = 'top';
      for (const id of ordered) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= cutoff) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive);
    return () => {
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, []);

  // Measure active desktop nav link to glide frosted pill bubble smoothly
  useEffect(() => {
    const syncBubble = () => {
      const el = navRefs.current[activeSection];
      if (el) {
        setNavBubble({
          left: el.offsetLeft,
          width: el.offsetWidth,
          visible: true,
        });
      } else {
        setNavBubble((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };
    syncBubble();
    window.addEventListener('resize', syncBubble);
    return () => window.removeEventListener('resize', syncBubble);
  }, [activeSection]);

  const handleNavTap = (id) => {
    navLockUntilRef.current = Date.now() + 720;
    setActiveSection(id);
  };

  const dockIdx = (() => {
    if (activeSection === 'projects') return 1;
    if (activeSection === 'experience') return 2;
    if (['ai-work', 'skills', 'education', 'achievements'].includes(activeSection)) return 3;
    if (activeSection === 'contact') return 4;
    return 0;
  })();

  // Close cinema lightbox on Escape
  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div style={styles.page}>
      {showIntro && (
        <IntroSplash
          key={introKey}
          onRevealStart={() => setIntroRevealing(true)}
          onComplete={() => {
            setShowIntro(false);
            setIntroRevealing(false);
          }}
        />
      )}

      {/* Top Monochrome Scroll Ribbon */}
      <div style={{ ...styles.progressBar, width: `${scrollPct}%` }} />

      {/* Mouse-Following Monochrome Ambient Light */}
      <div
        style={{
          ...styles.cursorSpotlight,
          background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.055), transparent 68%)`,
        }}
      />

      {/* STICKY EDITORIAL NAVBAR (HIDES WHILE SCROLLING, REAPPEARS WHEN STOPPED) */}
      <header
        style={{
          ...styles.navWrap,
          transform: navHidden ? 'translateY(-110%)' : 'translateY(0)',
          opacity: navHidden ? 0 : 1,
          pointerEvents: navHidden ? 'none' : 'auto',
        }}
      >
        <div className="bw-nav-inner" style={styles.navInner}>
          <a href="#top" style={styles.brandLink} aria-label="Ajil Home">
            <AjilLogo size={21} ready={heroReady} />
          </a>

          <nav className="bw-desktop-nav" style={styles.navLinks} aria-label="Primary navigation">
            <span
              aria-hidden="true"
              style={{
                ...styles.desktopNavBubble,
                width: navBubble.width,
                transform: `translateX(${navBubble.left}px)`,
                opacity: navBubble.visible ? 1 : 0,
              }}
            />
            {[
              ['projects', 'Apps'],
              ['experience', 'Experience'],
              ['ai-work', 'AI & IoT'],
              ['skills', 'Skills'],
              ['contact', 'Contact'],
            ].map(([id, label]) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  ref={(el) => {
                    navRefs.current[id] = el;
                  }}
                  href={`#${id}`}
                  onClick={() => handleNavTap(id)}
                  className="bw-nav-link"
                  style={{
                    ...styles.navItem,
                    color: isActive ? '#FFFFFF' : '#A1A1AA',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {isActive && <span style={styles.navActiveDot} />}
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>

          <div style={styles.navActions}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bw-btn"
              style={styles.iconBtn}
              title="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="bw-btn linkedin-btn"
              style={styles.linkedinIconBtn}
              title="LinkedIn"
            >
              <Linkedin size={16} color="#FFFFFF" />
            </a>
            <a href="#contact" className="bw-btn" style={styles.primaryNavBtn}>
              <span className="bw-nav-cta-long">Get in Touch</span>
              <span className="bw-nav-cta-short" style={{ display: 'none' }}>Hire</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </header>

      <main id="top" style={styles.mainWrap}>
        {/* FULL-BLEED MONOCHROME HERO WITH STUDIO DESK BACKGROUND */}
        <section style={styles.heroBand}>
          {/* Animated Background Image Layer */}
          <div style={styles.heroBgLayer} aria-hidden="true">
            <img
              src={PROFILE.heroBgUrl}
              alt=""
              className="hero-bg-kenburns"
              style={styles.heroBgImage}
            />
            <div style={styles.heroBgScrimH} />
            <div style={styles.heroBgScrimV} />
            <div className="bw-aurora-orb" style={styles.auroraCoral} />
            <div className="bw-aurora-orb" style={styles.auroraWhite} />
          </div>

          <div
            className="bw-hero-pad"
            style={{
              ...styles.heroContainer,
              transform: showIntro && !introRevealing ? 'scale(0.955)' : 'scale(1)',
              opacity: showIntro && !introRevealing ? 0.65 : 1,
              transition:
                'transform 760ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="bw-hero-grid" style={styles.heroGrid}>
              <div style={styles.heroLeft}>
                <div className={heroReady ? 'hero-enter-1' : 'hero-wait'} style={styles.heroBadges}>
                  <span style={styles.statusPill}>
                    <span style={styles.coralDot} className="coral-beacon" />
                    <span className="mono-font">{PROFILE.fullName.toUpperCase()}</span>
                  </span>
                  <span style={styles.locPill}>
                    <MapPin size={12} color="#FF4D5A" />
                    <span>{PROFILE.location}</span>
                  </span>
                </div>

                <div className={heroReady ? 'hero-enter-2' : 'hero-wait'}>
                  <div className="mono-font" style={styles.tickerRow}>
                    <span style={{ color: '#FF4D5A' }}>&gt;_</span>
                    <span key={roleIdx} className="ticker-swap" style={styles.tickerRole}>
                      {PROFILE.rotatingRoles[roleIdx]}
                    </span>
                  </div>

                  <h1 className="bw-hero-headline" style={styles.heroHeadline}>
                    Building software that runs clean from API to screen<span style={{ color: '#FF4D5A' }}>.</span>
                  </h1>
                </div>

                <p className={`${heroReady ? 'hero-enter-3' : 'hero-wait'} bw-hero-copy`} style={styles.heroCopy}>
                  {PROFILE.summary}
                </p>

                <div className={`${heroReady ? 'hero-enter-4' : 'hero-wait'} bw-hero-ctas`} style={styles.heroCtas}>
                  <a href="#projects" className="bw-btn" style={styles.whiteBtn}>
                    <span>Explore Mobile Projects</span>
                    <ArrowDownRight size={16} />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bw-btn"
                    style={styles.ghostBtn}
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bw-btn linkedin-btn"
                    style={styles.linkedinBtn}
                  >
                    <Linkedin size={15} color="#FFFFFF" />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className={`${heroReady ? 'hero-enter-5' : 'hero-wait'} bw-hero-metrics`} style={styles.metricsBar}>
                  {PROFILE.metrics.map((m) => (
                    <div key={m.label} style={styles.metricCell}>
                      <span className="mono-font" style={styles.metricLbl}>{m.label}</span>
                      <strong style={styles.metricVal}>{m.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Sleek Glass Spec Index Over Background */}
              <div className={heroReady ? 'hero-enter-right' : 'hero-wait'}>
                <aside
                  className="bw-float bw-holo-card"
                  style={styles.heroSpecCard}
                >
                  <div style={styles.specCoralAccentLine} />
                  <div style={styles.specTop}>
                    <div style={styles.specTitleGroup}>
                      <Terminal size={14} color="#FF4D5A" />
                      <span className="mono-font" style={styles.specTitle}>SYSTEM.PROFILE</span>
                    </div>
                    <span className="mono-font" style={styles.specTag}>ONLINE</span>
                  </div>

                  <div style={styles.specRows}>
                    <div style={styles.specRow}>
                      <span className="mono-font" style={styles.specKey}>ROLE</span>
                      <span style={styles.specVal}>Jr. Software Consultant</span>
                    </div>
                    <div style={styles.specRow}>
                      <span className="mono-font" style={styles.specKey}>FLAGSHIP</span>
                      <span style={styles.specVal}>Product Finder & Van Sales</span>
                    </div>
                    <div style={styles.specRow}>
                      <span className="mono-font" style={styles.specKey}>BACKEND</span>
                      <span style={styles.specVal}>Python · Django DRF · MySQL</span>
                    </div>
                    <div style={{ ...styles.specRow, borderBottom: 'none' }}>
                      <span className="mono-font" style={styles.specKey}>FRONTEND</span>
                      <span style={styles.specVal}>React.js · Flutter · Dart</span>
                    </div>
                  </div>

                  <a href="#projects" style={styles.specFooterLink}>
                    <span>Jump to featured mobile builds</span>
                    <ChevronRight size={15} />
                  </a>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* SMOOTH INFINITE MONOCHROME TECH MARQUEE */}
        <div style={styles.marqueeBand}>
          <div style={styles.marqueeFadeLeft} />
          <div style={styles.marqueeFadeRight} />
          <div className="marquee-track">
            {[...MARQUEE_TECH, ...MARQUEE_TECH].map((item, idx) => (
              <span key={`${item}-${idx}`} className="mono-font" style={styles.marqueeItem}>
                {item} <span style={styles.marqueeDot}>◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* FLAGSHIP MOBILE & FULL-STACK PROJECTS (ASYMMETRIC EDITORIAL LAYOUT) */}
        <section id="projects" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>01 / FEATURED APPLICATIONS</span>
            </div>
            <h2 style={styles.sectionHeading}>Production Mobile & Distribution Systems</h2>
            <p style={styles.sectionLead}>
              Designed and engineered for real field sales and multi-role supplier commerce - built with Flutter, Django REST APIs, and scalable SQL databases.
            </p>
          </div>

          <div style={styles.editorialProjectsStack}>
            {FLAGSHIP_MOBILE_PROJECTS.map((proj, idx) => {
              const isExpanded = expandedProject === proj.id;
              const reverse = idx % 2 === 1;
              const activeMobTab = mobileProjTab[proj.id] || 'about';
              const tabIdx = activeMobTab === 'about' ? 0 : activeMobTab === 'arch' ? 1 : 2;
              return (
                <article
                  key={proj.id}
                  className={`bw-card bw-holo-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} bw-split-row bw-proj-card-mobile`}
                  style={{
                    ...styles.editorialProjCard,
                    transitionDelay: `${idx * 90}ms`,
                  }}
                >
                  {/* Visual Column (tap to inspect full-screen) */}
                  <button
                    type="button"
                    onClick={() => setLightboxProject(proj)}
                    className="bw-media-col"
                    style={{
                      ...styles.editorialMediaCol,
                      ...styles.mediaBtnReset,
                      order: reverse ? 2 : 1,
                    }}
                    aria-label={`Inspect ${proj.title} screens`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="bw-media"
                      style={styles.editorialMediaImg}
                    />
                    <span className="mono-font" style={styles.projNumBadge}>
                      {proj.num}
                    </span>
                    <span className="mono-font bw-inspect-chip" style={styles.inspectChip}>
                      <Maximize2 size={10} color="#FF4D5A" />
                      <span>INSPECT</span>
                    </span>
                  </button>

                  {/* Narrative Column */}
                  <div
                    className="bw-info-col"
                    style={{
                      ...styles.editorialInfoCol,
                      order: reverse ? 1 : 2,
                    }}
                  >
                    <span className="mono-font" style={styles.projBadge}>{proj.badge}</span>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <div style={styles.projSubtitle}>{proj.subtitle}</div>

                    {/* Mobile Segmented Tab Switcher (About / Architecture / Stack) */}
                    <div className="bw-mobile-only bw-seg-bar" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 4 }}>
                      <span
                        aria-hidden="true"
                        className="bw-seg-indicator"
                        style={{
                          width: 'calc(33.333% - 2.66px)',
                          transform: `translateX(${tabIdx * 100}%)`,
                        }}
                      />
                      {[
                        ['about', 'Overview'],
                        ['arch', 'Highlights'],
                        ['stack', 'Stack'],
                      ].map(([tKey, tLbl]) => (
                        <button
                          key={tKey}
                          type="button"
                          onClick={() =>
                            setMobileProjTab((prev) => ({ ...prev, [proj.id]: tKey }))
                          }
                          className={`bw-seg-btn${activeMobTab === tKey ? ' is-active' : ''}`}
                        >
                          {tLbl}
                        </button>
                      ))}
                    </div>

                    {/* Mobile Interactive Tab Body */}
                    <div className="bw-mobile-only" style={{ display: 'grid', gap: 10 }}>
                      {activeMobTab === 'about' && (
                        <div key="about" className="bw-morph-pane" style={{ display: 'grid', gap: 12 }}>
                          <p style={styles.projBody}>{proj.description}</p>
                          <div style={styles.projBtns}>
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${proj.title} GitHub repository`}
                              title={proj.githubUrl}
                              className="bw-btn"
                              style={styles.whiteBtnSm}
                            >
                              <Github size={15} />
                              <ExternalLink size={13} />
                            </a>
                            <button
                              type="button"
                              onClick={() => setLightboxProject(proj)}
                              style={styles.expandBtn}
                            >
                              <Maximize2 size={13} color="#FF4D5A" />
                              <span>Zoom Screens</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {activeMobTab === 'arch' && (
                        <ul key="arch" className="bw-morph-pane" style={styles.highlightsList}>
                          {proj.highlights.map((h) => (
                            <li key={h} style={styles.highlightItem}>
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeMobTab === 'stack' && (
                        <div key="stack" className="bw-morph-pane" style={styles.techStrip}>
                          {proj.tech.map((t) => (
                            <span key={t} className="mono-font" style={styles.techTag}>
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Desktop Full Editorial Layout */}
                    <div className="bw-desktop-only" style={{ display: 'grid', gap: 10 }}>
                      <p style={styles.projBody}>{proj.description}</p>

                      <div style={styles.techStrip}>
                        {proj.tech.map((t) => (
                          <span key={t} className="mono-font" style={styles.techTag}>
                            {t}
                          </span>
                        ))}
                      </div>

                      {isExpanded && (
                        <ul style={styles.highlightsList}>
                          {proj.highlights.map((h) => (
                            <li key={h} style={styles.highlightItem}>
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div style={styles.projBtns}>
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${proj.title} GitHub repository`}
                          title={proj.githubUrl}
                          className="bw-btn"
                          style={styles.whiteBtnSm}
                        >
                          <Github size={15} />
                          <ExternalLink size={13} />
                        </a>

                        <button
                          type="button"
                          onClick={() => setExpandedProject(isExpanded ? null : proj.id)}
                          style={styles.expandBtn}
                        >
                          {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                          <span>{isExpanded ? 'Hide Details' : 'Architecture Highlights'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* WORK EXPERIENCE TIMELINE */}
        <section id="experience" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>02 / EXPERIENCE</span>
            </div>
            <h2 style={styles.sectionHeading}>Professional Roles</h2>
          </div>

          {/* Mobile: Sleek Vertical Timeline with Expandable Role Cards */}
          <div className="bw-mobile-only bw-exp-timeline">
            {EXPERIENCE.map((exp, idx) => {
              const isOpen = expandedExpIdx === idx;
              return (
                <div
                  key={`mob-${exp.company}`}
                  className={`bw-exp-tl-item reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}${exp.current ? ' is-current' : ''}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <span className={`bw-exp-tl-node${exp.current ? ' is-current' : ''}`} aria-hidden="true" />
                  <div className={`bw-exp-mob-card${exp.current ? ' is-current' : ''}`}>
                    <button
                      type="button"
                      className="bw-exp-mob-trigger"
                      onClick={() => setExpandedExpIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <div className="bw-exp-mob-meta">
                        <span className="mono-font bw-exp-mob-period">{exp.period}</span>
                        {exp.current && <span className="mono-font bw-exp-mob-live">CURRENT</span>}
                      </div>

                      <div className="bw-exp-mob-head">
                        <div style={{ minWidth: 0 }}>
                          <h3 className="bw-exp-mob-role">{exp.role}</h3>
                          <div className="bw-exp-mob-company">
                            <Briefcase size={12} color={exp.current ? '#FF4D5A' : '#71717A'} />
                            <span>{exp.company}</span>
                          </div>
                        </div>
                        <span className={`bw-exp-mob-chevron${isOpen ? ' is-open' : ''}`} aria-hidden="true">
                          <ChevronRight size={15} />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="bw-exp-mob-body bw-morph-pane">
                        <ul className="bw-exp-mob-list">
                          {exp.bullets.map((b) => (
                            <li key={b} className="bw-exp-mob-li">
                              <span className="bw-exp-mob-bullet" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop: Full Editorial Experience Stack */}
          <div className="bw-desktop-only" style={styles.expStack}>
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={exp.company}
                className={`bw-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                style={{
                  ...styles.expCard,
                  transitionDelay: `${idx * 100}ms`,
                }}
              >
                <div style={styles.expTop}>
                  <div style={styles.expRoleMeta}>
                    <span className="mono-font" style={styles.expNumber}>{exp.num}</span>
                    <div>
                      <div style={styles.expTitleLine}>
                        <h3 style={styles.expRole}>{exp.role}</h3>
                        {exp.current && <span className="mono-font" style={styles.activeTag}>CURRENT</span>}
                      </div>
                      <div style={styles.expCompany}>{exp.company}</div>
                    </div>
                  </div>
                  <span className="mono-font" style={styles.periodBadge}>{exp.period}</span>
                </div>

                <ul style={styles.expList}>
                  {exp.bullets.map((b) => (
                    <li key={b} style={styles.expLi}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED AI & COMPUTER VISION PROJECTS */}
        <section id="ai-work" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>03 / RESEARCH & AI SYSTEMS</span>
            </div>
            <h2 style={styles.sectionHeading}>Healthcare, Vision & IoT Builds</h2>
            <span className="mono-font bw-swipe-hint">
              SWIPE CARDS <span className="bw-swipe-arrow">→</span>
            </span>
          </div>

          <div
            ref={aiDeckRef}
            onScroll={() => syncDeckIdx(aiDeckRef.current, setAiDeckIdx, SELECTED_PROJECTS.length)}
            className="bw-two-col mobile-snap-deck"
            style={styles.twoCol}
          >
            {SELECTED_PROJECTS.map((item, idx) => (
              <div
                key={item.title}
                className={`bw-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                style={{
                  ...styles.secCard,
                  transitionDelay: `${idx * 90}ms`,
                }}
              >
                <div style={styles.secTop}>
                  <span className="mono-font" style={styles.secNum}>{item.num}</span>
                  <span className="mono-font" style={styles.secTag}>{item.tag}</span>
                </div>
                <h3 style={styles.secTitle}>{item.title}</h3>
                <p style={styles.secDesc}>{item.description}</p>
                <div style={styles.techStrip}>
                  {item.tech.map((t) => (
                    <span key={t} className="mono-font" style={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bw-mobile-only bw-carousel-dots" aria-hidden="true">
            {SELECTED_PROJECTS.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => scrollDeckTo(aiDeckRef, i)}
                className={`bw-carousel-dot${aiDeckIdx === i ? ' is-active' : ''}`}
                style={{ border: 'none', padding: 0, cursor: 'pointer' }}
              />
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>04 / CAPABILITIES</span>
            </div>
            <h2 style={styles.sectionHeading}>Technical &amp; Product Stack</h2>
          </div>

          {/* Mobile: Clean Interactive Category Selector + 2-Column Structured Bento Grid */}
          <div className="bw-mobile-only" style={{ display: 'grid', gap: 12 }}>
            <div className="bw-seg-bar" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <span
                aria-hidden="true"
                className="bw-seg-indicator"
                style={{
                  width: 'calc(25% - 2px)',
                  transform: `translateX(${mobileSkillIdx * 100}%)`,
                }}
              />
              {['Code', 'Backend', 'Mobile', 'AI & DB'].map((shortLbl, idx) => (
                <button
                  key={shortLbl}
                  type="button"
                  onClick={() => setMobileSkillIdx(idx)}
                  className={`bw-seg-btn${mobileSkillIdx === idx ? ' is-active' : ''}`}
                  style={{ fontSize: 11, padding: '7px 2px' }}
                >
                  {shortLbl}
                </button>
              ))}
            </div>

            <div key={mobileSkillIdx} className="bw-card bw-morph-pane" style={styles.skillBox}>
              <div style={styles.skillBoxHead}>
                <Layers size={15} color="#FF4D5A" />
                <h3 style={styles.skillGroup}>{SKILLS[mobileSkillIdx].group}</h3>
              </div>
              <div className="bw-mobile-skill-grid">
                {SKILLS[mobileSkillIdx].items.map((sk) => (
                  <div
                    key={sk}
                    className="bw-mobile-skill-cell"
                    style={sk.length > 14 ? { gridColumn: '1 / -1' } : undefined}
                  >
                    <span style={styles.skillIconBadge}>
                      <TechIcon name={sk} size={14} />
                    </span>
                    <span>{sk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: Clean 4-Card Capabilities Grid */}
          <div className="bw-skills-grid bw-desktop-only" style={styles.skillsGrid}>
            {SKILLS.map((grp, idx) => (
              <div
                key={grp.group}
                className={`bw-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                style={{
                  ...styles.skillBox,
                  transitionDelay: `${idx * 70}ms`,
                }}
              >
                <div style={styles.skillBoxHead}>
                  <Layers size={15} color="#FFFFFF" />
                  <h3 style={styles.skillGroup}>{grp.group}</h3>
                </div>
                <div style={styles.techStrip}>
                  {grp.items.map((sk) => (
                    <span key={sk} style={styles.skillPill}>
                      <TechIcon name={sk} size={14} />
                      <span>{sk}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>05 / ACADEMIC FOUNDATION</span>
            </div>
            <h2 style={styles.sectionHeading}>Education</h2>
          </div>

          <div className="bw-two-col" style={styles.twoCol}>
            {EDUCATION.map((ed, idx) => (
              <div
                key={ed.degree}
                className={`bw-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} bw-ledger-card-mobile`}
                style={{
                  ...styles.eduCard,
                  transitionDelay: `${idx * 80}ms`,
                }}
              >
                <div style={styles.eduCardTop}>
                  <div style={styles.eduBadgeGroup}>
                    <span style={styles.eduIconWrap}>
                      <GraduationCap size={15} color="#FF4D5A" />
                    </span>
                    <span className="mono-font" style={styles.eduPeriod}>{ed.period}</span>
                  </div>
                  <span className="mono-font" style={styles.scoreTagCoral}>{ed.score}</span>
                </div>
                <h3 style={styles.eduDegree}>{ed.degree}</h3>
                <div style={styles.ledgerSub}>{ed.school}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRESENTATIONS, HONORS & ACHIEVEMENTS */}
        <section id="achievements" className="bw-section-pad" style={styles.section}>
          <div className="reveal-bw reveal-left" style={styles.sectionHeader}>
            <div style={styles.kickerRow}>
              <span style={styles.coralRule} />
              <span className="mono-font" style={styles.kicker}>06 / RECOGNITION &amp; LEADERSHIP</span>
            </div>
            <h2 style={styles.sectionHeading}>Presentations &amp; Achievements</h2>
          </div>

          <div className="bw-two-col" style={styles.twoCol}>
            {ACHIEVEMENTS.map((ach, idx) => (
              <div
                key={ach.title}
                className={`bw-card reveal-bw ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} bw-ledger-card-mobile`}
                style={{
                  ...styles.achCard,
                  transitionDelay: `${idx * 70}ms`,
                }}
              >
                <div style={styles.achCardTop}>
                  <span className="mono-font" style={styles.achIndex}>0{idx + 1}</span>
                  <Award size={14} color="#71717A" />
                </div>
                <strong style={styles.achCardTitle}>{ach.title}</strong>
                <div style={styles.ledgerSub}>{ach.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT FINALE WITH BESPOKE Ajil LOGO */}
        <section id="contact" className="bw-section-pad bw-footer-safe" style={styles.contactSection}>
          <div className="bw-card reveal-bw bw-contact-card" style={styles.contactCard}>
            <div className="bw-contact-head" style={styles.contactProfileRow}>
              <div style={styles.contactLogoBadge} className="bw-contact-badge">
                <LogoVideoMark size={56} loop playbackRate={1.25} borderless paused={showIntro} />
              </div>
              <div style={{ minWidth: 0 }}>
                <span className="mono-font" style={styles.kicker}>07 / CONNECT</span>
                <h2 className="bw-contact-title" style={styles.contactTitle}>Ready for impactful engineering work.</h2>
                <p className="bw-desktop-only" style={styles.contactSubtitle}>
                  Ajil C Shajan · Thrissur, Kerala - reach out for full-stack web, Flutter mobile, or Django REST roles.
                </p>
              </div>
            </div>
            <p className="bw-mobile-only" style={{ ...styles.contactSubtitle, marginTop: 0 }}>
              Ajil C Shajan · Thrissur, Kerala - open to full-stack web, Flutter mobile &amp; Django REST roles.
            </p>

            <div className="bw-contact-btns" style={styles.contactBtns}>
              <a href={`mailto:${PROFILE.email}`} className="bw-btn" style={styles.whiteBtn}>
                <Mail size={15} />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="bw-btn"
                style={styles.ghostBtn}
              >
                {copiedEmail ? <Check size={15} color="#FFFFFF" /> : <Copy size={15} />}
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>
              <a href="tel:+918078923590" className="bw-btn bw-phone-btn" style={styles.ghostBtn}>
                <Phone size={15} />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="bw-btn"
                style={styles.ghostBtn}
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="bw-btn linkedin-btn"
                style={styles.linkedinBtn}
              >
                <Linkedin size={15} color="#FFFFFF" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <footer className="bw-footer-mobile" style={styles.footer}>
            <span className="mono-font">© {new Date().getFullYear()} AJIL C SHAJAN</span>
            <span>Thrissur, Kerala · {PROFILE.email}</span>
          </footer>
        </section>
      </main>

      {/* FLOATING MOBILE GLASS THUMB-DOCK WITH SMOOTH SLIDING BUBBLE & SCROLL AUTO-HIDE */}
      <nav
        className={`bw-mobile-dock${navHidden ? ' is-scrolling' : ''}`}
        aria-label="Mobile quick navigation"
      >
        <div className="bw-dock-track">
          <div
            aria-hidden="true"
            className="bw-dock-bubble"
            style={{ transform: `translateX(${dockIdx * 100}%)` }}
          >
            <div className="bw-dock-bubble-inner">
              <span className="bw-dock-dot" />
            </div>
          </div>

          {[
            { id: 'top', idx: 0, label: 'Home', Icon: Home },
            { id: 'projects', idx: 1, label: 'Apps', Icon: Smartphone },
            { id: 'experience', idx: 2, label: 'Work', Icon: Briefcase },
            { id: 'ai-work', idx: 3, label: 'AI', Icon: Cpu },
            { id: 'contact', idx: 4, label: 'Contact', Icon: Send },
          ].map(({ id, idx, label, Icon }) => {
            const active = dockIdx === idx;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => handleNavTap(id)}
                className={`bw-dock-item${active ? ' is-active' : ''}`}
              >
                <Icon size={15} color={active ? '#FFFFFF' : '#8E8E98'} />
                <span>{label}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* FULL-SCREEN CINEMA LIGHTBOX FOR APP MOCKUPS */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          style={styles.lightboxBackdrop}
        >
          <div
            className="bw-lightbox-panel"
            onClick={(e) => e.stopPropagation()}
            style={styles.lightboxPanel}
          >
            <div style={styles.lightboxHead}>
              <div>
                <span className="mono-font" style={styles.lightboxBadge}>{lightboxProject.badge}</span>
                <h3 style={styles.lightboxTitle}>{lightboxProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close preview"
                style={styles.lightboxClose}
              >
                <X size={18} />
              </button>
            </div>
            <div style={styles.lightboxImgFrame}>
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                style={styles.lightboxImg}
              />
            </div>
            <div style={styles.lightboxFoot}>
              <span style={{ fontSize: 13, color: '#A1A1AA' }}>{lightboxProject.subtitle}</span>
              <a
                href={lightboxProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="bw-btn"
                style={styles.whiteBtnSm}
              >
                <Github size={14} />
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    background: '#060606',
    color: '#FFFFFF',
    overflowX: 'hidden',
  },
  progressBar: {
    position: 'fixed',
    top: 0,
    left: 0,
    height: 2.5,
    background: 'linear-gradient(90deg, #FF4D5A 0%, #FF7882 32%, #FFFFFF 100%)',
    zIndex: 60,
    transition: 'width 60ms linear',
  },
  cursorSpotlight: {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 2,
  },
  navWrap: {
    position: 'sticky',
    top: 0,
    zIndex: 45,
    background: 'rgba(6, 6, 6, 0.8)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
  },
  navInner: {
    maxWidth: 1160,
    margin: '0 auto',
    height: 68,
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brandLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
    color: '#FFFFFF',
  },
  navMonogram: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: '#FFFFFF',
    color: '#060606',
    fontSize: 16,
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  brandTextCol: {
    display: 'grid',
    lineHeight: 1.18,
  },
  brandName: {
    fontSize: 14.5,
    fontWeight: 800,
    letterSpacing: '-0.01em',
  },
  brandSub: {
    fontSize: 10.5,
    color: '#A1A1AA',
    letterSpacing: '0.08em',
  },
  navLinks: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '4px 6px',
    borderRadius: 999,
    background: 'rgba(255, 255, 255, 0.035)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
  },
  desktopNavBubble: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    left: 0,
    borderRadius: 999,
    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.06) 100%)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15)',
    transition: 'transform 380ms cubic-bezier(0.28, 1.28, 0.56, 1), width 300ms ease, opacity 220ms ease',
    pointerEvents: 'none',
    zIndex: 0,
  },
  navItem: {
    position: 'relative',
    zIndex: 1,
    textDecoration: 'none',
    fontSize: 13,
    fontWeight: 500,
    color: '#A1A1AA',
    padding: '6px 12px',
    borderRadius: 999,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    whiteSpace: 'nowrap',
  },
  navActiveDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: '#FF4D5A',
  },
  navActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    border: '1px solid rgba(255, 255, 255, 0.16)',
    background: '#0C0C0E',
    color: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  },
  linkedinIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    border: '1px solid rgba(10, 102, 194, 0.65)',
    background: '#0A66C2',
    color: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  },
  primaryNavBtn: {
    height: 36,
    padding: '0 14px',
    borderRadius: 10,
    background: '#FFFFFF',
    color: '#060606',
    fontSize: 12.5,
    fontWeight: 700,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  mainWrap: {
    position: 'relative',
    zIndex: 3,
  },
  heroBand: {
    position: 'relative',
    overflow: 'hidden',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  heroBgLayer: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  heroBgImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'right center',
    opacity: 0.48,
  },
  heroBgScrimH: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(90deg, #060606 28%, rgba(6,6,6,0.72) 62%, rgba(6,6,6,0.38) 100%)',
  },
  heroBgScrimV: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(6,6,6,0.35) 0%, transparent 35%, #060606 100%)',
  },
  auroraCoral: {
    position: 'absolute',
    top: '-18%',
    right: '-8%',
    width: 340,
    height: 340,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255, 77, 90, 0.14) 0%, transparent 70%)',
    filter: 'blur(42px)',
    pointerEvents: 'none',
  },
  auroraWhite: {
    position: 'absolute',
    bottom: '-22%',
    left: '-10%',
    width: 360,
    height: 360,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 72%)',
    filter: 'blur(48px)',
    pointerEvents: 'none',
  },
  heroContainer: {
    position: 'relative',
    zIndex: 2,
    maxWidth: 1160,
    margin: '0 auto',
    padding: '32px 24px 64px',
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1.22fr 0.78fr',
    gap: 40,
    alignItems: 'center',
  },
  heroLeft: {
    display: 'grid',
    gap: 20,
  },
  heroBadges: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  statusPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 9,
    padding: '5px 12px',
    borderRadius: 999,
    background: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: 600,
    letterSpacing: '0.06em',
  },
  coralDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#FF4D5A',
  },
  locPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '5px 11px',
    borderRadius: 999,
    background: 'rgba(12, 12, 14, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    color: '#D4D4D8',
    fontSize: 12,
    fontWeight: 500,
  },
  tickerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
    minHeight: 22,
    fontSize: 12.5,
    letterSpacing: '0.08em',
  },
  tickerRole: {
    color: '#FFFFFF',
    fontWeight: 600,
  },
  heroHeadline: {
    margin: 0,
    fontSize: 'clamp(2.4rem, 4.7vw, 3.85rem)',
    fontWeight: 800,
    lineHeight: 1.06,
    letterSpacing: '-0.035em',
    color: '#FFFFFF',
  },
  heroCopy: {
    margin: 0,
    paddingLeft: 14,
    borderLeft: '2px solid rgba(255, 77, 90, 0.72)',
    fontSize: 16,
    color: '#D4D4D8',
    maxWidth: 600,
    lineHeight: 1.7,
  },
  heroCtas: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
    marginTop: 4,
  },
  whiteBtn: {
    height: 44,
    padding: '0 20px',
    borderRadius: 12,
    border: 'none',
    background: '#FFFFFF',
    color: '#060606',
    fontSize: 13.5,
    fontWeight: 800,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    textDecoration: 'none',
    cursor: 'pointer',
  },
  ghostBtn: {
    height: 44,
    padding: '0 16px',
    borderRadius: 12,
    border: '1px solid rgba(255, 255, 255, 0.22)',
    background: 'rgba(12, 12, 14, 0.72)',
    backdropFilter: 'blur(12px)',
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    textDecoration: 'none',
    cursor: 'pointer',
  },
  linkedinBtn: {
    height: 44,
    padding: '0 16px',
    borderRadius: 12,
    border: '1px solid rgba(56, 152, 255, 0.5)',
    background: '#0A66C2',
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 700,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    textDecoration: 'none',
    cursor: 'pointer',
  },
  metricsBar: {
    marginTop: 10,
    paddingTop: 18,
    borderTop: '1px solid rgba(255, 255, 255, 0.14)',
    display: 'flex',
    gap: 32,
    flexWrap: 'wrap',
  },
  metricCell: {
    display: 'grid',
    gap: 3,
  },
  metricLbl: {
    fontSize: 10.5,
    color: '#71717A',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  metricVal: {
    fontSize: 14,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  heroSpecCard: {
    position: 'relative',
    overflow: 'hidden',
    background: 'rgba(12, 12, 14, 0.78)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    borderRadius: 20,
    padding: 20,
    display: 'grid',
    gap: 14,
    boxShadow: '0 28px 60px -20px rgba(0, 0, 0, 0.85)',
  },
  specCoralAccentLine: {
    position: 'absolute',
    top: 0,
    left: 20,
    width: 64,
    height: 2.5,
    borderRadius: 999,
    background: '#FF4D5A',
  },
  specTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  specTitleGroup: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  },
  specTitle: {
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '0.08em',
    color: '#FFFFFF',
  },
  specTag: {
    padding: '2px 8px',
    borderRadius: 999,
    border: '1px solid rgba(255, 255, 255, 0.25)',
    fontSize: 10,
    color: '#FFFFFF',
    letterSpacing: '0.08em',
  },
  specRows: {
    display: 'grid',
  },
  specRow: {
    padding: '9px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  specKey: {
    fontSize: 11,
    color: '#71717A',
    letterSpacing: '0.08em',
  },
  specVal: {
    fontSize: 13,
    fontWeight: 600,
    color: '#F4F4F5',
    textAlign: 'right',
  },
  specFooterLink: {
    padding: '10px 12px',
    borderRadius: 10,
    background: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: 600,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  marqueeBand: {
    position: 'relative',
    padding: '18px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    background: '#09090B',
    overflow: 'hidden',
  },
  marqueeFadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 90,
    background: 'linear-gradient(90deg, #09090B 0%, transparent 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  marqueeFadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 90,
    background: 'linear-gradient(270deg, #09090B 0%, transparent 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  marqueeItem: {
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '0.14em',
    color: '#A1A1AA',
    paddingRight: 28,
    whiteSpace: 'nowrap',
  },
  marqueeDot: {
    marginLeft: 28,
    fontSize: 9,
    color: '#FF4D5A',
    opacity: 0.85,
  },
  kickerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  coralRule: {
    width: 24,
    height: 2,
    borderRadius: 999,
    background: '#FF4D5A',
    flexShrink: 0,
  },
  section: {
    maxWidth: 1160,
    margin: '0 auto',
    padding: '60px 24px 36px',
  },
  sectionHeader: {
    maxWidth: 680,
    marginBottom: 28,
  },
  kicker: {
    display: 'block',
    fontSize: 11.5,
    fontWeight: 600,
    letterSpacing: '0.12em',
    color: '#A1A1AA',
    marginBottom: 0,
  },
  sectionHeading: {
    margin: 0,
    fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
    fontWeight: 800,
    letterSpacing: '-0.03em',
    color: '#FFFFFF',
    lineHeight: 1.15,
  },
  sectionLead: {
    margin: '10px 0 0',
    fontSize: 15,
    color: '#A1A1AA',
  },
  editorialProjectsStack: {
    display: 'grid',
    gap: 24,
  },
  editorialProjCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 24,
    padding: 18,
    display: 'grid',
    gridTemplateColumns: '1.05fr 0.95fr',
    gap: 24,
    alignItems: 'center',
  },
  editorialMediaCol: {
    position: 'relative',
    aspectRatio: '16 / 10',
    borderRadius: 16,
    overflow: 'hidden',
    background: '#060606',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  editorialMediaImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  projNumBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    padding: '4px 10px',
    borderRadius: 999,
    background: 'rgba(6, 6, 6, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 600,
  },
  editorialInfoCol: {
    padding: '8px 10px',
    display: 'grid',
    gap: 12,
  },
  projBadge: {
    fontSize: 11,
    letterSpacing: '0.1em',
    color: '#A1A1AA',
  },
  projTitle: {
    margin: 0,
    fontSize: 24,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    color: '#FFFFFF',
  },
  projSubtitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#D4D4D8',
  },
  projBody: {
    margin: 0,
    fontSize: 14,
    color: '#A1A1AA',
    lineHeight: 1.65,
  },
  techStrip: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 7,
  },
  techTag: {
    padding: '4px 9px',
    borderRadius: 7,
    background: '#141417',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    color: '#E4E4E7',
    fontSize: 11,
  },
  highlightsList: {
    margin: '4px 0 0',
    paddingLeft: 18,
    display: 'grid',
    gap: 6,
    fontSize: 13.5,
    color: '#D4D4D8',
  },
  highlightItem: {
    lineHeight: 1.5,
  },
  projBtns: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
    marginTop: 4,
  },
  whiteBtnSm: {
    height: 38,
    padding: '0 15px',
    borderRadius: 10,
    background: '#FFFFFF',
    color: '#060606',
    fontSize: 12.5,
    fontWeight: 800,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    textDecoration: 'none',
  },
  expandBtn: {
    height: 38,
    padding: '0 13px',
    borderRadius: 10,
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: '#141417',
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    cursor: 'pointer',
  },
  expStack: {
    display: 'grid',
    gap: 16,
  },
  expCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 20,
    padding: '22px 24px',
    display: 'grid',
    gap: 14,
  },
  expTop: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
  },
  expRoleMeta: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 14,
  },
  expNumber: {
    width: 34,
    height: 34,
    borderRadius: 9,
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: '#141417',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 600,
    color: '#FFFFFF',
    flexShrink: 0,
  },
  expTitleLine: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  expRole: {
    margin: 0,
    fontSize: 18,
    fontWeight: 800,
    color: '#FFFFFF',
  },
  activeTag: {
    padding: '2px 8px',
    borderRadius: 999,
    background: 'rgba(255, 77, 90, 0.16)',
    border: '1px solid rgba(255, 77, 90, 0.45)',
    color: '#FF7882',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.06em',
  },
  expCompany: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: 500,
    color: '#D4D4D8',
  },
  periodBadge: {
    padding: '4px 11px',
    borderRadius: 999,
    background: '#141417',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    fontSize: 11.5,
    color: '#D4D4D8',
  },
  expList: {
    margin: 0,
    paddingLeft: 18,
    display: 'grid',
    gap: 7,
  },
  expLi: {
    fontSize: 14,
    color: '#A1A1AA',
    lineHeight: 1.6,
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 18,
  },
  secCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 20,
    padding: 22,
    display: 'grid',
    gap: 11,
    alignContent: 'start',
  },
  secTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  secNum: {
    fontSize: 12,
    color: '#71717A',
    fontWeight: 600,
  },
  secTag: {
    padding: '3px 9px',
    borderRadius: 999,
    border: '1px solid rgba(255, 255, 255, 0.16)',
    fontSize: 10.5,
    color: '#E4E4E7',
  },
  secTitle: {
    margin: 0,
    fontSize: 17.5,
    fontWeight: 800,
    color: '#FFFFFF',
  },
  secDesc: {
    margin: 0,
    fontSize: 14,
    color: '#A1A1AA',
    lineHeight: 1.6,
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 16,
  },
  skillBox: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 18,
    padding: 20,
    display: 'grid',
    gap: 12,
    alignContent: 'start',
  },
  skillBoxHead: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  skillGroup: {
    margin: 0,
    fontSize: 15,
    fontWeight: 800,
    color: '#FFFFFF',
  },
  skillPill: {
    padding: '6px 11px',
    borderRadius: 9,
    background: '#141417',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    color: '#E4E4E7',
    fontSize: 12.5,
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
  },
  skillIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 7,
    background: '#141418',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  ledgerCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: 20,
    padding: 22,
    display: 'grid',
    gap: 16,
    alignContent: 'start',
  },
  ledgerTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
  },
  ledgerHeading: {
    margin: 0,
    fontSize: 17,
    fontWeight: 800,
    color: '#FFFFFF',
  },
  ledgerRows: {
    display: 'grid',
    gap: 14,
  },
  ledgerItem: {
    paddingBottom: 14,
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'grid',
    gap: 4,
  },
  timelineItem: {
    paddingLeft: 12,
    borderLeft: '2px solid rgba(255, 77, 90, 0.55)',
  },
  skillBulletDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: '#FF4D5A',
    flexShrink: 0,
  },
  achIndex: {
    fontSize: 10.5,
    fontWeight: 700,
    color: '#FF4D5A',
    background: 'rgba(255, 77, 90, 0.12)',
    border: '1px solid rgba(255, 77, 90, 0.35)',
    borderRadius: 6,
    padding: '2px 7px',
    flexShrink: 0,
  },
  eduCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    borderRadius: 18,
    padding: '20px 22px',
    display: 'grid',
    gap: 8,
    alignContent: 'start',
  },
  eduCardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 4,
  },
  eduBadgeGroup: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 9,
  },
  eduIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 9,
    background: 'rgba(255, 77, 90, 0.1)',
    border: '1px solid rgba(255, 77, 90, 0.28)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eduPeriod: {
    fontSize: 11,
    color: '#A1A1AA',
    letterSpacing: '0.06em',
  },
  scoreTagCoral: {
    padding: '3px 10px',
    borderRadius: 999,
    background: '#141418',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: 700,
  },
  eduDegree: {
    margin: 0,
    fontSize: 16,
    fontWeight: 800,
    color: '#FFFFFF',
    lineHeight: 1.3,
  },
  achCard: {
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.11)',
    borderRadius: 16,
    padding: '18px 20px',
    display: 'grid',
    gap: 7,
    alignContent: 'start',
  },
  achCardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  achCardTitle: {
    fontSize: 14.5,
    fontWeight: 700,
    color: '#FFFFFF',
    lineHeight: 1.35,
  },
  ledgerItemTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  ledgerItemTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  scoreTag: {
    padding: '2px 8px',
    borderRadius: 999,
    background: '#141417',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    color: '#FFFFFF',
    fontSize: 11,
  },
  ledgerSub: {
    fontSize: 13,
    color: '#A1A1AA',
    lineHeight: 1.5,
  },
  contactSection: {
    maxWidth: 1160,
    margin: '0 auto',
    padding: '26px 24px 56px',
  },
  contactCard: {
    background: '#050507',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    borderRadius: 24,
    padding: 30,
    display: 'grid',
    gap: 22,
  },
  contactProfileRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 18,
    flexWrap: 'wrap',
  },
  contactLogoBadge: {
    width: 56,
    height: 56,
    borderRadius: 14,
    flexShrink: 0,
  },
  contactTitle: {
    margin: 0,
    fontSize: 24,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    color: '#FFFFFF',
  },
  contactSubtitle: {
    margin: '4px 0 0',
    fontSize: 14.5,
    color: '#A1A1AA',
  },
  contactBtns: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  footer: {
    marginTop: 24,
    paddingTop: 18,
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
    fontSize: 12.5,
    color: '#71717A',
  },
  mediaBtnReset: {
    width: '100%',
    padding: 0,
    cursor: 'zoom-in',
    display: 'block',
    textAlign: 'left',
  },
  inspectChip: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '5px 10px',
    borderRadius: 999,
    background: 'rgba(6, 6, 6, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.08em',
    backdropFilter: 'blur(8px)',
  },
  lightboxBackdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    background: 'rgba(4, 4, 6, 0.9)',
    backdropFilter: 'blur(18px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  lightboxPanel: {
    width: '100%',
    maxWidth: 960,
    background: '#0C0C0E',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: 22,
    padding: 18,
    display: 'grid',
    gap: 14,
    boxShadow: '0 32px 90px rgba(0, 0, 0, 0.9)',
  },
  lightboxHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  lightboxBadge: {
    fontSize: 10,
    letterSpacing: '0.1em',
    color: '#FF4D5A',
    display: 'block',
    marginBottom: 2,
  },
  lightboxTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 800,
    color: '#FFFFFF',
  },
  lightboxClose: {
    width: 38,
    height: 38,
    borderRadius: 11,
    border: '1px solid rgba(255, 255, 255, 0.18)',
    background: '#141418',
    color: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  lightboxImgFrame: {
    borderRadius: 14,
    overflow: 'hidden',
    background: '#060606',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  lightboxImg: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  lightboxFoot: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
  },
};
