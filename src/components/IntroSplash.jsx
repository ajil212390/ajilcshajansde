import React, { useEffect, useRef, useState } from 'react';

/**
 * Cinematic 60fps Canvas Warp + Vector Trace + Split-Curtain Opening Scene
 * Monochrome obsidian (#060606) with minimal 10% Coral Red (#FF4D5A) energy accents.
 */
export default function IntroSplash({ onComplete }) {
  const canvasRef = useRef(null);
  const [pct, setPct] = useState(0);
  const [stage, setStage] = useState('loading'); // 'loading' | 'splitting' | 'done'
  const skippedRef = useRef(false);

  const finishIntro = () => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    setPct(100);
    setStage('splitting');
    setTimeout(() => {
      setStage('done');
      onComplete?.();
    }, 680);
  };

  // Lock page scroll while intro plays
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Allow Esc / Space / Enter to skip immediately
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Smooth non-linear boot progress counter (0 -> 100 in ~2.05s)
  useEffect(() => {
    const start = performance.now();
    const duration = 2050;
    let rafId = 0;

    const tick = (now) => {
      if (skippedRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeInOutQuart curve
      const eased = t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      const next = Math.min(100, Math.round(eased * 100));
      setPct(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => finishIntro(), 220);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // 3D Starfield / Warp Motion Canvas Backdrop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = Math.min(110, Math.max(55, Math.floor((width * height) / 14000)));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * 1000 + 80,
      pz: 0,
      coral: i % 10 === 0, // ~10% subtle coral particles
    }));
    particles.forEach((p) => {
      p.pz = p.z;
    });

    let rafId = 0;
    const draw = () => {
      ctx.fillStyle = 'rgba(6, 6, 6, 0.34)';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const speed = skippedRef.current ? 42 : 17;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.pz = p.z;
        p.z -= speed;
        if (p.z <= 12) {
          p.x = (Math.random() - 0.5) * width * 1.4;
          p.y = (Math.random() - 0.5) * height * 1.4;
          p.z = 1000;
          p.pz = 1000;
        }

        const sx = cx + (p.x / p.z) * 320;
        const sy = cy + (p.y / p.z) * 320;
        const px = cx + (p.x / p.pz) * 320;
        const py = cy + (p.y / p.pz) * 320;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        const alpha = Math.min(0.85, (1 - p.z / 1000) * 0.9);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = p.coral
          ? `rgba(255, 77, 90, ${Math.min(0.95, alpha + 0.15)})`
          : `rgba(255, 255, 255, ${alpha * 0.65})`;
        ctx.lineWidth = p.coral ? 1.8 : 1.15;
        ctx.stroke();
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (stage === 'done') return null;

  const isSplitting = stage === 'splitting';
  const statusText =
    pct < 34
      ? 'INIT // CORE ARCHITECTURE'
      : pct < 70
        ? 'LINK // FLUTTER · DJANGO DRF · SQL'
        : pct < 99
          ? 'MOUNT // PRODUCTION SHOWCASE'
          : 'READY // AJIL C SHAJAN';

  return (
    <div style={st.root} aria-label="Portfolio opening sequence">
      {/* Split Architectural Shutters */}
      <div
        style={{
          ...st.shutterTop,
          transform: isSplitting ? 'translateY(-100%)' : 'translateY(0)',
        }}
      />
      <div
        style={{
          ...st.shutterBottom,
          transform: isSplitting ? 'translateY(100%)' : 'translateY(0)',
        }}
      />

      {/* Center Laser Seam Flash on Curtain Open */}
      <div
        style={{
          ...st.seamFlash,
          opacity: isSplitting ? 0.95 : 0,
          transform: isSplitting ? 'scaleX(1.25)' : 'scaleX(0.1)',
        }}
      />

      {/* Warp Particle Canvas + Center Stage */}
      <div
        style={{
          ...st.contentLayer,
          opacity: isSplitting ? 0 : 1,
          transform: isSplitting ? 'scale(1.06)' : 'scale(1)',
        }}
      >
        <canvas ref={canvasRef} style={st.canvas} />

        {/* Subtle Architectural Corner Crosshairs */}
        <span className="mono-font" style={{ ...st.cornerMark, top: 22, left: 22 }}>
          [+ 10.52°N · 76.21°E]
        </span>
        <span className="mono-font" style={{ ...st.cornerMark, top: 22, right: 22 }}>
          PORTFOLIO // 2026
        </span>

        {/* Center Animated Vector Monogram + Wordmark */}
        <div style={st.centerBox}>
          <div style={st.orbitalWrap}>
            <div className="intro-ring-spin" style={st.orbitalRing} />
            <svg
              width="86"
              height="86"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: 'relative', zIndex: 2 }}
            >
              <rect width="64" height="64" rx="16" fill="#060606" />
              <rect
                x="1.5"
                y="1.5"
                width="61"
                height="61"
                rx="14.5"
                stroke="#FFFFFF"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
              {/* Animated SVG Stroke Draw for the Faceted Luxury A Monogram */}
              <g className="intro-stroke-trace" stroke="#FFFFFF" strokeWidth="1.25" fill="none">
                <path d="M28.4 15H35.4L26.8 35.6L13.2 46.8L28.4 15Z" />
                <path d="M25.4 38.4L21.8 48H14.2L25.4 38.4Z" />
                <path d="M36.8 16.2L45.4 34.4L37.8 37.4L33.2 26.8L36.8 16.2Z" />
                <path d="M39.8 40.4L46.8 36.8L51 48H44L39.8 40.4Z" />
              </g>
              <g className="intro-fill-reveal" fill="#FFFFFF">
                <path d="M28.4 15H35.4L26.8 35.6L13.2 46.8L28.4 15Z" />
                <path d="M25.4 38.4L21.8 48H14.2L25.4 38.4Z" />
                <path d="M36.8 16.2L45.4 34.4L37.8 37.4L33.2 26.8L36.8 16.2Z" />
                <path d="M39.8 40.4L46.8 36.8L51 48H44L39.8 40.4Z" />
              </g>
              <path
                className="intro-coral-slash"
                d="M23.4 48L27.8 37.8L45.8 35L23.4 48Z"
                fill="#FF4D5A"
              />
            </svg>
          </div>

          <div className="intro-title-reveal" style={st.brandStack}>
            <div style={st.wordmark}>
              Ajil<span style={{ color: '#FF4D5A' }}>.</span>
            </div>
            <div className="mono-font" style={st.subtitle}>
              FULL-STACK &amp; MOBILE DEVELOPER
            </div>
          </div>

          {/* Boot Progress Telemetry */}
          <div style={st.loaderBox}>
            <div style={st.loaderMeta}>
              <span className="mono-font" style={st.statusMsg}>
                <span style={st.statusDot} />
                {statusText}
              </span>
              <span className="mono-font" style={st.pctText}>
                {String(pct).padStart(3, '0')}%
              </span>
            </div>
            <div style={st.track}>
              <div style={{ ...st.fill, width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={finishIntro}
          className="mono-font bw-btn"
          style={st.skipBtn}
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}

const st = {
  root: {
    position: 'fixed',
    inset: 0,
    zIndex: 999,
    pointerEvents: 'auto',
    overflow: 'hidden',
  },
  shutterTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50.2%',
    background: '#050507',
    transition: 'transform 650ms cubic-bezier(0.77, 0, 0.175, 1)',
    zIndex: 1,
  },
  shutterBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50.2%',
    background: '#050507',
    transition: 'transform 650ms cubic-bezier(0.77, 0, 0.175, 1)',
    zIndex: 1,
  },
  seamFlash: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 1.5,
    background: 'linear-gradient(90deg, transparent 0%, #FF4D5A 50%, transparent 100%)',
    transformOrigin: 'center center',
    transition: 'transform 280ms ease, opacity 340ms ease',
    zIndex: 2,
    pointerEvents: 'none',
  },
  contentLayer: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 360ms ease, transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
    zIndex: 3,
  },
  canvas: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
  cornerMark: {
    position: 'absolute',
    fontSize: 10,
    letterSpacing: '0.14em',
    color: 'rgba(255, 255, 255, 0.42)',
    pointerEvents: 'none',
  },
  centerBox: {
    position: 'relative',
    zIndex: 4,
    display: 'grid',
    justifyItems: 'center',
    gap: 20,
    padding: '0 24px',
    width: '100%',
    maxWidth: 400,
    textAlign: 'center',
  },
  orbitalWrap: {
    position: 'relative',
    width: 132,
    height: 132,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitalRing: {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: '1px dashed rgba(255, 255, 255, 0.18)',
    boxShadow: '0 0 60px rgba(255, 77, 90, 0.12)',
  },
  brandStack: {
    display: 'grid',
    gap: 6,
  },
  wordmark: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontSize: 36,
    fontWeight: 800,
    letterSpacing: '-0.045em',
    lineHeight: 1,
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 10.5,
    letterSpacing: '0.18em',
    color: '#A1A1AA',
  },
  loaderBox: {
    width: '100%',
    maxWidth: 320,
    display: 'grid',
    gap: 8,
    marginTop: 6,
  },
  loaderMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  statusMsg: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    fontSize: 10,
    letterSpacing: '0.08em',
    color: '#D4D4D8',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#FF4D5A',
    boxShadow: '0 0 8px rgba(255, 77, 90, 0.9)',
  },
  pctText: {
    fontSize: 11,
    fontWeight: 700,
    color: '#FFFFFF',
    fontVariantNumeric: 'tabular-nums',
  },
  track: {
    width: '100%',
    height: 2.5,
    borderRadius: 999,
    background: 'rgba(255, 255, 255, 0.12)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
    background: 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 70%, #FF4D5A 100%)',
    boxShadow: '0 0 12px rgba(255, 77, 90, 0.65)',
  },
  skipBtn: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    padding: '7px 13px',
    borderRadius: 999,
    border: '1px solid rgba(255, 255, 255, 0.18)',
    background: 'rgba(12, 12, 16, 0.8)',
    color: '#D4D4D8',
    fontSize: 10.5,
    letterSpacing: '0.1em',
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    zIndex: 5,
  },
};
