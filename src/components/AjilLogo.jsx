import React, { useEffect, useRef } from 'react';

/**
 * Faceted luxury Swiss-tech "A" monogram SVG mark (retained for static fallback if needed).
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
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.55)',
      }}
    >
      <rect width="64" height="64" rx="15" fill="#060606" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="13.5"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path d="M28.4 15H35.4L26.8 35.6L13.2 46.8L28.4 15Z" fill="#FFFFFF" />
      <path d="M25.4 38.4L21.8 48H14.2L25.4 38.4Z" fill="#FFFFFF" />
      <path d="M36.8 16.2L45.4 34.4L37.8 37.4L33.2 26.8L36.8 16.2Z" fill="#FFFFFF" />
      <path d="M39.8 40.4L46.8 36.8L51 48H44L39.8 40.4Z" fill="#FFFFFF" />
      <path d="M23.4 48L27.8 37.8L45.8 35L23.4 48Z" fill="#FF4D5A" />
    </svg>
  );
}

/**
 * Seamless slashing video logo mark blended into dark obsidian surfaces.
 * Uses no static poster and stays hidden until playback begins so the slash
 * animation always initiates cleanly from darkness without flashing a static icon first.
 */
export function LogoVideoMark({
  size = 56,
  loop = false,
  playbackRate = 1.25,
  onStart,
  onEnded,
  borderless = false,
}) {
  const vidRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const applySpeed = () => {
      try {
        v.playbackRate = playbackRate;
      } catch {
        // Ignore if browser restricts playbackRate before ready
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

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: borderless ? 0 : Math.round(size * 0.24),
        overflow: 'hidden',
        background: borderless ? 'transparent' : '#060608',
        border: borderless ? 'none' : '1px solid rgba(255, 255, 255, 0.14)',
        mixBlendMode: borderless ? 'lighten' : 'normal',
        flexShrink: 0,
        maskImage: borderless
          ? 'radial-gradient(circle at center, black 48%, transparent 94%)'
          : undefined,
        WebkitMaskImage: borderless
          ? 'radial-gradient(circle at center, black 48%, transparent 94%)'
          : undefined,
      }}
    >
      <video
        ref={vidRef}
        src="/ajil-logo-anim.mp4"
        autoPlay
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
          transform: 'scale(1.06)',
          filter: borderless ? 'contrast(1.24) brightness(0.94)' : 'contrast(1.22) brightness(0.95)',
          mixBlendMode: borderless ? 'normal' : 'lighten',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
      {!borderless && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 0 8px 2px #050507',
            borderRadius: 'inherit',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}

export default function AjilLogo({
  size = 36,
  wordmarkSize = 21,
  markRef,
  hideMark = false,
}) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}>
      <div
        ref={markRef}
        style={{
          opacity: hideMark ? 0 : 1,
          transition: 'opacity 180ms ease',
          display: 'inline-flex',
          flexShrink: 0,
        }}
      >
        <LogoVideoMark size={size} loop playbackRate={1.25} borderless />
      </div>
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontWeight: 800,
          fontSize: wordmarkSize,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        Ajil
      </span>
    </div>
  );
}
