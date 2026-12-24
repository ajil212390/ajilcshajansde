import React, { useEffect, useRef, useState } from 'react';

/**
 * Refined architectural opening reveal featuring Ajil's bespoke A mark,
 * precision dot-grid studio depth, technical kinetic title, and silk curtain lift.
 */
export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'lift' | 'done'
  const skippedRef = useRef(false);

  const dismiss = () => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    setPhase('lift');
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 620);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(dismiss, 1450);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (phase === 'done') return null;

  const isLifting = phase === 'lift';

  return (
    <div
      aria-label="Portfolio opening screen"
      style={{
        ...st.curtain,
        transform: isLifting ? 'translateY(-102%)' : 'translateY(0%)',
        borderBottomLeftRadius: isLifting ? 36 : 0,
        borderBottomRightRadius: isLifting ? 36 : 0,
      }}
    >
      {/* Subtle Architectural Dot-Grid + Atmospheric Spotlight */}
      <div style={st.dotGrid} aria-hidden="true" />
      <div style={st.spotlight} aria-hidden="true" />

      <div
        style={{
          ...st.stage,
          opacity: isLifting ? 0 : 1,
          transform: isLifting ? 'translateY(-24px) scale(0.98)' : 'translateY(0) scale(1)',
        }}
      >
        {/* Subtle Optical Precision Ring + Bespoke Faceted A Logo */}
        <div style={st.emblemShell}>
          <div className="intro-halo-pulse" style={st.haloRing} aria-hidden="true" />
          <div className="intro-emblem-pop" style={st.logoBadgeWrap}>
            <img src="/ajil-logo.png" alt="Ajil logo" style={st.logoImg} />
            <span aria-hidden="true" className="intro-sheen-bar" style={st.sheenBar} />
          </div>
        </div>

        {/* Technical Masked Editorial Title Reveal */}
        <div style={st.textMask}>
          <div className="intro-name-slide" style={st.techHeadline}>
            <span>BUILD</span>
            <span style={st.coralSep}>/</span>
            <span>SCALE</span>
            <span style={st.coralSep}>/</span>
            <span>SHIP</span>
          </div>
        </div>

        {/* Thin coral-to-white laser draw hairline */}
        <div className="intro-line-draw" style={st.coralLine} />

        <div className="mono-font intro-role-fade" style={st.roleLine}>
          API · MOBILE · WEB ARCHITECTURE
        </div>
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="mono-font"
        style={st.skipBtn}
      >
        Skip →
      </button>
    </div>
  );
}

const st = {
  curtain: {
    position: 'fixed',
    inset: 0,
    zIndex: 999,
    background: '#050507',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition:
      'transform 620ms cubic-bezier(0.76, 0, 0.24, 1), border-radius 450ms ease',
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.95)',
    overflow: 'hidden',
  },
  dotGrid: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
    maskImage: 'radial-gradient(circle at center, black 12%, transparent 66%)',
    WebkitMaskImage: 'radial-gradient(circle at center, black 12%, transparent 66%)',
    opacity: 0.45,
    pointerEvents: 'none',
  },
  spotlight: {
    position: 'absolute',
    width: 480,
    height: 480,
    borderRadius: '50%',
    background:
      'radial-gradient(circle, rgba(255, 255, 255, 0.065) 0%, rgba(255, 77, 90, 0.07) 38%, transparent 72%)',
    filter: 'blur(38px)',
    pointerEvents: 'none',
  },
  stage: {
    position: 'relative',
    zIndex: 2,
    display: 'grid',
    justifyItems: 'center',
    textAlign: 'center',
    gap: 14,
    padding: '0 24px',
    transition: 'opacity 320ms ease, transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  emblemShell: {
    position: 'relative',
    width: 116,
    height: 116,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  haloRing: {
    position: 'absolute',
    inset: 0,
    borderRadius: 30,
    border: '1px solid rgba(255, 77, 90, 0.32)',
    pointerEvents: 'none',
  },
  logoBadgeWrap: {
    position: 'relative',
    width: 88,
    height: 88,
    borderRadius: 22,
    overflow: 'hidden',
    border: '1.5px solid rgba(255, 255, 255, 0.22)',
    background: '#060606',
    boxShadow: '0 24px 56px rgba(0, 0, 0, 0.85), 0 0 40px rgba(255, 77, 90, 0.16)',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  sheenBar: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.32) 50%, transparent 70%)',
    pointerEvents: 'none',
  },
  textMask: {
    overflow: 'hidden',
    paddingTop: 2,
  },
  techHeadline: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontSize: 'clamp(1.45rem, 4.4vw, 2.05rem)',
    fontWeight: 800,
    letterSpacing: '0.06em',
    lineHeight: 1.08,
    color: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
  },
  coralSep: {
    color: '#FF4D5A',
    fontWeight: 700,
  },
  coralLine: {
    width: 78,
    height: 2,
    borderRadius: 999,
    background: 'linear-gradient(90deg, #FF4D5A 0%, #FFFFFF 100%)',
    transformOrigin: 'center',
  },
  roleLine: {
    fontSize: 10.5,
    letterSpacing: '0.2em',
    color: '#A1A1AA',
  },
  skipBtn: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    padding: '6px 12px',
    borderRadius: 999,
    border: '1px solid rgba(255, 255, 255, 0.14)',
    background: 'rgba(255, 255, 255, 0.04)',
    color: '#A1A1AA',
    fontSize: 11,
    letterSpacing: '0.06em',
    cursor: 'pointer',
  },
};
