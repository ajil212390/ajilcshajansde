import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Architectural opening reveal whose obsidian slate radial backdrop matches
 * the exact dark studio atmosphere of the slashing logo video, with silky eased transitions.
 */
export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'lift' | 'done'
  const liftedRef = useRef(false);

  const triggerLift = () => {
    if (liftedRef.current) return;
    liftedRef.current = true;
    setPhase('lift');
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 820);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const fallbackTimer = setTimeout(triggerLift, 3850);
    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prev;
    };
  }, []);

  if (phase === 'done') return null;

  const isLifting = phase === 'lift';

  return (
    <div
      aria-label="Portfolio opening screen"
      style={{
        ...st.curtain,
        opacity: isLifting ? 0 : 1,
        transform: isLifting ? 'translateY(-100%)' : 'translateY(0%)',
        borderBottomLeftRadius: isLifting ? 42 : 0,
        borderBottomRightRadius: isLifting ? 42 : 0,
      }}
    >
      <div style={st.spotlight} aria-hidden="true" />

      <div
        style={{
          ...st.stage,
          opacity: isLifting ? 0 : 1,
          transform: isLifting ? 'translateY(-18px) scale(0.985)' : 'translateY(0) scale(1)',
        }}
      >
        <div style={st.emblemShell}>
          <LogoVideoMark
            size={96}
            playbackRate={1.25}
            borderless
            onEnded={() => setTimeout(triggerLift, 240)}
          />
        </div>

        <div style={st.textMask}>
          <div className="intro-name-slide" style={st.techHeadline}>
            <span>BUILD</span>
            <span style={st.coralSep}>/</span>
            <span>SCALE</span>
            <span style={st.coralSep}>/</span>
            <span>SHIP</span>
          </div>
        </div>

        <div className="intro-line-draw" style={st.coralLine} />

        <div className="mono-font intro-role-fade" style={st.roleLine}>
          API · MOBILE · WEB ARCHITECTURE
        </div>
      </div>
    </div>
  );
}

const st = {
  curtain: {
    position: 'fixed',
    inset: 0,
    zIndex: 999,
    background:
      'radial-gradient(circle at 50% 45%, #16181D 0%, #0C0D10 42%, #050507 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition:
      'transform 820ms cubic-bezier(0.22, 1, 0.36, 1), opacity 680ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 600ms ease',
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.95)',
    overflow: 'hidden',
  },
  spotlight: {
    position: 'absolute',
    width: 520,
    height: 520,
    borderRadius: '50%',
    background:
      'radial-gradient(circle, rgba(255, 255, 255, 0.045) 0%, rgba(255, 77, 90, 0.035) 38%, transparent 72%)',
    filter: 'blur(48px)',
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
    transition:
      'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 580ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  emblemShell: {
    position: 'relative',
    width: 112,
    height: 112,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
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
};
