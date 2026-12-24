import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Clean camera-push architectural opening screen:
 * Plays the centered slashing logo animation on pure black (#050507), then
 * dissolves cleanly with a subtle forward zoom reveal into the website.
 */
export default function IntroSplash({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'reveal' | 'done'
  const revealedRef = useRef(false);

  const triggerReveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setPhase('reveal');
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 560);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const fallbackTimer = setTimeout(triggerReveal, 3200);
    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prev;
    };
  }, []);

  if (phase === 'done') return null;

  const isRevealing = phase === 'reveal';

  return (
    <div
      aria-label="Portfolio opening screen"
      style={{
        ...st.overlay,
        opacity: isRevealing ? 0 : 1,
        transform: isRevealing ? 'scale(1.06)' : 'scale(1)',
        pointerEvents: isRevealing ? 'none' : 'auto',
      }}
    >
      <div style={st.emblemWrap}>
        <LogoVideoMark
          size={136}
          playbackRate={1.35}
          borderless
          onEnded={() => setTimeout(triggerReveal, 140)}
        />
      </div>

      {/* Subtle bottom coral hairline sweep during final reveal */}
      <div
        aria-hidden="true"
        style={{
          ...st.revealBeam,
          transform: isRevealing ? 'scaleX(1)' : 'scaleX(0)',
          opacity: isRevealing ? 0.9 : 0,
        }}
      />
    </div>
  );
}

const st = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 998,
    background: '#050507',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    willChange: 'opacity, transform',
    transition:
      'opacity 540ms cubic-bezier(0.22, 1, 0.36, 1), transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  emblemWrap: {
    width: 136,
    height: 136,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  revealBeam: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    background: 'linear-gradient(90deg, transparent 0%, #FF4D5A 50%, transparent 100%)',
    transformOrigin: 'center center',
    transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease',
    pointerEvents: 'none',
  },
};
