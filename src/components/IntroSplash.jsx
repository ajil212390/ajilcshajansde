import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Minimal architectural opening screen:
 * - Centered slashing logo video + red-and-white gradient progress bar (no % text)
 * - Synced progress duration matching video playback
 * - Smooth GPU FLIP glide docking the A emblem into the header navbar slot
 */
export default function IntroSplash({ targetRef, onDocked, onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'docking' | 'done'
  const [flyTransform, setFlyTransform] = useState('translate3d(0px, 0px, 0) scale(1)');
  const [flyOpacity, setFlyOpacity] = useState(1);
  const logoWrapRef = useRef(null);
  const triggeredRef = useRef(false);

  const triggerDock = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    const fromEl = logoWrapRef.current;
    const toEl = targetRef?.current;

    if (fromEl && toEl) {
      const from = fromEl.getBoundingClientRect();
      const to = toEl.getBoundingClientRect();
      if (from.width > 0 && to.width > 0) {
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const scale = to.width / (from.width * 0.86);
        setFlyTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`);
      } else {
        setFlyTransform('translate3d(0px, -160px, 0) scale(0.34)');
        setFlyOpacity(0);
      }
    } else {
      setFlyTransform('translate3d(0px, -160px, 0) scale(0.34)');
      setFlyOpacity(0);
    }

    setPhase('docking');
    setTimeout(() => {
      onDocked?.();
    }, 440);
    setTimeout(() => {
      setFlyOpacity(0);
    }, 500);
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 640);
  };

  useEffect(() => {
    window.scrollTo?.(0, 0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const fallbackTimer = setTimeout(triggerDock, 3350);
    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prev;
    };
  }, []);

  if (phase === 'done') return null;

  const isDocking = phase === 'docking';

  return (
    <div
      aria-label="Portfolio opening animation"
      style={{
        ...st.root,
        pointerEvents: isDocking ? 'none' : 'auto',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          ...st.curtain,
          opacity: isDocking ? 0 : 1,
        }}
      />

      <div style={st.stageLayer} aria-hidden={isDocking}>
        <div
          ref={logoWrapRef}
          style={{
            ...st.flyLogoWrap,
            transform: flyTransform,
            opacity: flyOpacity,
          }}
        >
          <LogoVideoMark
            size={128}
            playbackRate={1.3}
            borderless
            onEnded={() => setTimeout(triggerDock, 120)}
          />
        </div>

        {/* Clean Red & White Gradient Progress Bar (no percentage text) */}
        <div
          style={{
            ...st.barWrap,
            opacity: isDocking ? 0 : 1,
            transform: isDocking ? 'translate3d(0, 6px, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
          <div style={st.barTrack}>
            <div className="intro-progress-fill" style={st.barFill} />
          </div>
        </div>
      </div>
    </div>
  );
}

const st = {
  root: {
    position: 'fixed',
    inset: 0,
    zIndex: 998,
  },
  curtain: {
    position: 'absolute',
    inset: 0,
    background: '#050507',
    transition: 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  stageLayer: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'grid',
    placeContent: 'center',
    justifyItems: 'center',
    gap: 18,
  },
  flyLogoWrap: {
    width: 128,
    height: 128,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transformOrigin: 'center center',
    willChange: 'transform, opacity',
    transition:
      'transform 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease',
  },
  barWrap: {
    width: 156,
    transition: 'opacity 260ms ease, transform 260ms ease',
  },
  barTrack: {
    width: '100%',
    height: 2.5,
    borderRadius: 999,
    background: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    background: 'linear-gradient(90deg, #FF4D5A 0%, #FFFFFF 100%)',
    transformOrigin: 'left center',
  },
};
