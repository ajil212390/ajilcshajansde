import React, { useEffect, useRef, useState } from 'react';

/**
 * Clean luxury editorial opening reveal featuring Ajil's bespoke generated logo,
 * masked typography entrance, coral hairline draw, and silk vertical curtain lift.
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
    }, 600);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(dismiss, 1300);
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
      {/* Subtle atmospheric obsidian studio spotlight */}
      <div style={st.spotlight} />

      <div
        style={{
          ...st.stage,
          opacity: isLifting ? 0 : 1,
          transform: isLifting ? 'translateY(-24px) scale(0.98)' : 'translateY(0) scale(1)',
        }}
      >
        {/* Bespoke generated A monogram emblem with sleek light-sheen sweep */}
        <div className="intro-emblem-pop" style={st.logoBadgeWrap}>
          <img src="/ajil-logo.png" alt="Ajil logo" style={st.logoImg} />
          <span aria-hidden="true" className="intro-sheen-bar" style={st.sheenBar} />
        </div>

        {/* Clean editorial masked upward name reveal */}
        <div style={st.textMask}>
          <div className="intro-name-slide" style={st.nameRow}>
            Ajil C Shajan<span style={{ color: '#FF4D5A' }}>.</span>
          </div>
        </div>

        {/* Thin coral-red signature draw hairline */}
        <div className="intro-line-draw" style={st.coralLine} />

        <div className="mono-font intro-role-fade" style={st.roleLine}>
          FULL-STACK &amp; MOBILE DEVELOPER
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
  spotlight: {
    position: 'absolute',
    width: 460,
    height: 460,
    borderRadius: '50%',
    background:
      'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, rgba(255, 77, 90, 0.05) 38%, transparent 72%)',
    filter: 'blur(36px)',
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
  logoBadgeWrap: {
    position: 'relative',
    width: 88,
    height: 88,
    borderRadius: 22,
    overflow: 'hidden',
    border: '1.5px solid rgba(255, 255, 255, 0.2)',
    background: '#060606',
    boxShadow: '0 24px 56px rgba(0, 0, 0, 0.85), 0 0 40px rgba(255, 77, 90, 0.14)',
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
      'linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%)',
    pointerEvents: 'none',
  },
  textMask: {
    overflow: 'hidden',
    paddingTop: 4,
  },
  nameRow: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontSize: 'clamp(1.65rem, 5vw, 2.35rem)',
    fontWeight: 800,
    letterSpacing: '-0.04em',
    lineHeight: 1.05,
    color: '#FFFFFF',
  },
  coralLine: {
    width: 64,
    height: 2,
    borderRadius: 999,
    background: 'linear-gradient(90deg, #FF4D5A 0%, #FFFFFF 100%)',
    transformOrigin: 'center',
  },
  roleLine: {
    fontSize: 10.5,
    letterSpacing: '0.2em',
    color: '#8E8E98',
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
