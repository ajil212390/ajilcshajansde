import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Logo-centered portal reveal:
 * Plays the centered slashing logo animation on pure black (#050507) synchronized
 * with a crisp red-and-white gradient progress line underneath, then expands a
 * coral-rimmed portal directly outward from the logo into the website.
 */
export default function IntroSplash({ onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'reveal' | 'done'
  const revealedRef = useRef(false);
  const barFillRef = useRef(null);

  const handleProgress = useCallback((pct) => {
    if (barFillRef.current) {
      barFillRef.current.style.transform = `scaleX(${pct})`;
    }
  }, []);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    if (barFillRef.current) {
      barFillRef.current.style.transform = 'scaleX(1)';
    }
    setPhase('reveal');
    onRevealStart?.();
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 800);
  }, [onComplete, onRevealStart]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const fallbackTimer = setTimeout(triggerReveal, 4800);
    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prev;
    };
  }, [triggerReveal]);

  if (phase === 'done') return null;

  const isRevealing = phase === 'reveal';

  return (
    <div
      aria-label="Portfolio opening screen"
      style={{
        ...st.overlay,
        pointerEvents: isRevealing ? 'none' : 'auto',
      }}
    >
      {/* Black veil with pixel-locked coral aperture edge opening outward from the logo */}
      <div
        aria-hidden="true"
        className={`intro-portal-backdrop${isRevealing ? ' is-revealing' : ''}`}
      />

      {/* Diagonal coral slash glint matching the A-mark angle as the portal opens */}
      <div
        aria-hidden="true"
        className={`intro-slash-flash${isRevealing ? ' is-revealing' : ''}`}
      />

      {/* Centered logo zooms forward and dissolves as the site blooms out from behind it */}
      <div
        style={{
          ...st.emblemWrap,
          transform: isRevealing ? 'scale(2.35)' : 'scale(1)',
          opacity: isRevealing ? 0 : 1,
        }}
      >
        <LogoVideoMark
          size={136}
          playbackRate={1.35}
          borderless
          onProgress={handleProgress}
          onEnded={() => setTimeout(triggerReveal, 90)}
        />
      </div>

      {/* Synchronized red-and-white progress line directly beneath the emblem */}
      <div
        aria-hidden="true"
        style={{
          ...st.progressTrack,
          opacity: isRevealing ? 0 : 1,
          transform: isRevealing ? 'translate(-50%, 6px)' : 'translate(-50%, 0)',
        }}
      >
        <div ref={barFillRef} style={st.progressFill} />
      </div>
    </div>
  );
}

const st = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 998,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemWrap: {
    position: 'relative',
    zIndex: 2,
    width: 136,
    height: 136,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    willChange: 'transform, opacity',
    transition:
      'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  progressTrack: {
    position: 'fixed',
    left: '50%',
    top: 'calc(50% + 84px)',
    zIndex: 2,
    width: 144,
    height: 3,
    borderRadius: 999,
    background: 'rgba(255, 255, 255, 0.12)',
    overflow: 'hidden',
    transition: 'opacity 220ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
    pointerEvents: 'none',
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    background: 'linear-gradient(90deg, #FF4D5A 0%, #FF7B85 52%, #FFFFFF 100%)',
    boxShadow: '0 0 12px rgba(255, 77, 90, 0.65), 0 0 6px rgba(255, 255, 255, 0.4)',
    transformOrigin: 'left center',
    transform: 'scaleX(0)',
    willChange: 'transform',
  },
};
