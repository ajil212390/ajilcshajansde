import React, { useEffect, useRef } from 'react';

/**
 * Faceted luxury Swiss-tech "A" monogram SVG mark.
 */
export function AjilMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ajil bespoke A logo"
      style={{
        flexShrink: 0,
        display: 'block',
        borderRadius: Math.round(size * 0.24),
      }}
    >
      <rect width="64" height="64" rx="15" fill="#060606" />
      <path d="M28.4 15H35.4L26.8 35.6L13.2 46.8L28.4 15Z" fill="#FFFFFF" />
      <path d="M25.4 38.4L21.8 48H14.2L25.4 38.4Z" fill="#FFFFFF" />
      <path d="M36.8 16.2L45.4 34.4L37.8 37.4L33.2 26.8L36.8 16.2Z" fill="#FFFFFF" />
      <path d="M39.8 40.4L46.8 36.8L51 48H44L39.8 40.4Z" fill="#FFFFFF" />
      <path d="M23.4 48L27.8 37.8L45.8 35L23.4 48Z" fill="#FF4D5A" />
    </svg>
  );
}

/**
 * Lightweight, zero-box-seam slashing video logo mark.
 * Uses brightness(0.86) + contrast(1.42) + screen blend + soft radial fade so dark
 * video margins crush completely to pure black and blend invisibly without square edges.
 * Pauses automatically via IntersectionObserver when scrolled offscreen for smooth 60fps perf.
 */
export function LogoVideoMark({
  size = 56,
  loop = false,
  playbackRate = 1.25,
  onStart,
  onEnded,
  borderless = false,
  paused = false,
}) {
  const wrapRef = useRef(null);
  const vidRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const applySpeed = () => {
      try {
        v.playbackRate = playbackRate;
      } catch {
        // Ignore
      }
    };
    const notifyStart = () => {
      if (startedRef.current) return;
      if (v.currentTime > 0 || v.readyState >= 2) {
        startedRef.current = true;
        onStart?.();
      }
    };

    applySpeed();
    if (!v.paused && v.readyState >= 2) notifyStart();

    v.addEventListener('loadedmetadata', applySpeed);
    v.addEventListener('play', applySpeed);
    v.addEventListener('playing', notifyStart);
    v.addEventListener('timeupdate', notifyStart);
    return () => {
      v.removeEventListener('loadedmetadata', applySpeed);
      v.removeEventListener('play', applySpeed);
      v.removeEventListener('playing', notifyStart);
      v.removeEventListener('timeupdate', notifyStart);
    };
  }, [playbackRate, onStart]);

  useEffect(() => {
    const el = wrapRef.current;
    const v = vidRef.current;
    if (!el || !v) return;
    if (paused) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !paused) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: borderless ? 0 : Math.round(size * 0.24),
        overflow: 'hidden',
        background: 'transparent',
        mixBlendMode: 'screen',
        flexShrink: 0,
        maskImage: borderless
          ? 'radial-gradient(circle at center, black 34%, rgba(0, 0, 0, 0.45) 58%, transparent 78%)'
          : 'radial-gradient(circle at center, black 55%, transparent 98%)',
        WebkitMaskImage: borderless
          ? 'radial-gradient(circle at center, black 34%, rgba(0, 0, 0, 0.45) 58%, transparent 78%)'
          : 'radial-gradient(circle at center, black 55%, transparent 98%)',
      }}
    >
      <video
        ref={vidRef}
        src="/ajil-logo-anim.mp4"
        autoPlay={!paused}
        muted
        playsInline
        preload="auto"
        loop={loop}
        onEnded={onEnded}
        aria-label="Animated Ajil logo"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 50%',
          transform: borderless ? 'scale(1.12)' : 'scale(1.1)',
          filter: 'brightness(0.84) contrast(1.42)',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

export default function AjilLogo({
  size = 34,
  wordmarkSize = 23,
  markRef,
  hideMark = false,
  revealWord = true,
}) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 0, whiteSpace: 'nowrap' }}>
      <div
        ref={markRef}
        style={{
          opacity: hideMark ? 0 : 1,
          transition: 'opacity 180ms ease',
          display: 'inline-flex',
          flexShrink: 0,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <AjilMark size={size} />
      </div>
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontWeight: 800,
          fontSize: wordmarkSize,
          lineHeight: 1,
          letterSpacing: '-0.03em',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          marginLeft: -4,
          opacity: revealWord ? 1 : 0,
          transform: revealWord ? 'translate3d(0, 1.5px, 0)' : 'translate3d(-14px, 1.5px, 0)',
          transition:
            'opacity 460ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, transform 540ms cubic-bezier(0.22, 1, 0.36, 1) 40ms',
        }}
      >
        jil
      </span>
    </div>
  );
}
