import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Synchronized pure-black architectural opening reveal: both the slashing logo
 * animation and technical headline animate together from a uniform matte-black surface.
 */
export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'lift' | 'done'
  const [started, setStarted] = useState(false);
  const liftedRef = useRef(false);

  const triggerLift = () => {
    if (liftedRef.current) return;
    liftedRef.current = true;
    setPhase('lift');
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 800);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Safety fallback if video start event is throttled in restricted environments
    const startGuard = setTimeout(() => setStarted(true), 450);
    const fallbackTimer = setTimeout(triggerLift, 3900);
    return () => {
      clearTimeout(startGuard);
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
        borderBottomLeftRadius: isLifting ? 40 : 0,
        borderBottomRightRadius: isLifting ? 40 : 0,
      }}
    >
      <div
        style={{
          ...st.stage,
          opacity: isLifting ? 0 : undefined,
          transform: isLifting ? 'translateY(-16px) scale(0.985)' : 'none',
        }}
      >
        <div style={st.emblemShell}>
          <LogoVideoMark
            size={96}
            playbackRate={1.25}
            borderless
            onStart={() => setStarted(true)}
            onEnded={() => setTimeout(triggerLift, 220)}
          />
        </div>

        <div style={st.textMask}>
          <div
            className={started ? 'intro-name-slide' : undefined}
            style={{ ...st.techHeadline, opacity: started ? undefined : 0 }}
          >
            <span>BUILD</span>
            <span style={st.coralSep}>/</span>
            <span>SCALE</span>
            <span style={st.coralSep}>/</span>
            <span>SHIP</span>
          </div>
        </div>

        <div
          className={started ? 'intro-line-draw' : undefined}
          style={{ ...st.coralLine, opacity: started ? undefined : 0 }}
        />

        <div
          className={`mono-font${started ? ' intro-role-fade' : ''}`}
          style={{ ...st.roleLine, opacity: started ? undefined : 0 }}
        >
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
    background: '#050507',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition:
      'transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 660ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 580ms ease',
    overflow: 'hidden',
  },
  stage: {
    display: 'grid',
    justifyItems: 'center',
    textAlign: 'center',
    gap: 14,
    padding: '0 24px',
    transition:
      'opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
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
