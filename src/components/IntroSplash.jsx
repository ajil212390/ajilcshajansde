import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Logo-centered portal reveal:
 * Plays the centered slashing logo animation on pure black (#050507), then
 * expands a radial coral-edged aperture outward directly from the center of the logo
 * while the emblem scales forward into the opening website.
 */
export default function IntroSplash({ onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'reveal' | 'done'
  const revealedRef = useRef(false);

  const triggerReveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setPhase('reveal');
    onRevealStart?.();
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 800);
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
          onEnded={() => setTimeout(triggerReveal, 90)}
        />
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
};
