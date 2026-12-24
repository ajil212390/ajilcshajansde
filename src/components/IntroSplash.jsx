import React, { useEffect, useRef, useState } from 'react';
import { LogoVideoMark } from './AjilLogo';

/**
 * Lightweight, seamless pure-black opening reveal:
 * - Zero visible square border around the logo (wide radial feather + crushed black screen blend).
 * - Text & logo ignite together, then FLIP-glide effortlessly into the header navbar slot.
 */
export default function IntroSplash({ targetRef, onDocked, onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'docking' | 'done'
  const [started, setStarted] = useState(false);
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
        // Scale relative to visual mark size inside the feathered 128px box -> target 36px box
        const scale = to.width / (from.width * 0.86);
        setFlyTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`);
      } else {
        setFlyTransform('translate3d(0px, -160px, 0) scale(0.36)');
        setFlyOpacity(0);
      }
    } else {
      setFlyTransform('translate3d(0px, -160px, 0) scale(0.36)');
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
    const startGuard = setTimeout(() => setStarted(true), 320);
    const fallbackTimer = setTimeout(triggerDock, 3550);
    return () => {
      clearTimeout(startGuard);
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prev;
    };
  }, []);

  if (phase === 'done') return null;

  const isDocking = phase === 'docking';

  return (
    <div
      aria-label="Portfolio opening screen"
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
            onStart={() => setStarted(true)}
            onEnded={() => setTimeout(triggerDock, 120)}
          />
        </div>

        <div
          style={{
            ...st.textBlock,
            opacity: isDocking ? 0 : 1,
            transform: isDocking ? 'translate3d(0, 8px, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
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
    textAlign: 'center',
    gap: 10,
    padding: '0 24px',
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
  textBlock: {
    display: 'grid',
    justifyItems: 'center',
    gap: 11,
    transition:
      'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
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
