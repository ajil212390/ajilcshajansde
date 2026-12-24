import React from 'react';
import {
  Braces,
  Database,
  Flame,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

/**
 * Crisp vector brand marks for languages, frameworks, databases, AI & tools.
 * Monochrome + subtle iconic accents to match the obsidian editorial aesthetic.
 */
export default function TechIcon({ name, size = 15 }) {
  const key = (name || '').toLowerCase();

  // Official Python twin-snake silhouette
  if (key === 'python') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.8S3 6.2 3 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V4.3S16.3 2 11.9 2zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
          fill="#FFFFFF"
        />
        <path
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6.2s2.8.3 2.8-4.1c0-4.4-2.5-4.2-2.5-4.2H17v2.1s.1 2.5-2.4 2.5h-4.2s-2.3 0-2.3 2.2v3.7S7.7 22 12.1 22zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
          fill="#FF4D5A"
        />
      </svg>
    );
  }

  // Official JavaScript rounded badge
  if (key === 'javascript') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#FFFFFF" />
        <path
          d="M12.2 17.8c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.5 0 .7-.2.7-.9v-4.5h1.4v4.5zm3.7 2.1c-1.4 0-2.3-.7-2.7-1.6l1.1-.7c.3.6.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.3-1.1l-.4-.2c-1.2-.5-1.9-1.1-1.9-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.2 1.3l-1.1.7c-.2-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.1 1.2 2.1 2.5 0 1.5-1.1 2.3-2.6 2.3z"
          fill="#060606"
        />
      </svg>
    );
  }

  // Official Dart folded kite
  if (key === 'dart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5.5 6.8L10.2 3h6.4l4.4 4.4v6.4L17 18.5H9.6L5.5 14.4V6.8z" fill="#27272A" />
        <path d="M5.5 6.8L16.6 17.9V18.5H9.6L5.5 14.4V6.8z" fill="#FFFFFF" />
        <path d="M10.2 3L21 13.8V7.4L16.6 3h-6.4z" fill="#A1A1AA" />
        <path d="M5.5 6.8L10.2 3l6.4 6.4-4.2 4.2-6.9-6.8z" fill="#FF4D5A" />
      </svg>
    );
  }

  // C Language Hexagon Badge
  if (key === 'c') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2L20.7 7v10L12 22 3.3 17V7L12 2z"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          fill="#141418"
        />
        <path
          d="M15.4 9.7A4.2 4.2 0 1015.4 14.3"
          stroke="#FF4D5A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // React.js Orbital Atom
  if (key.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#FF4D5A" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#FFFFFF" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  // Official Flutter Ribbons
  if (key.includes('flutter')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.8 2L4.2 11.6l3 3L19.8 2h-6z" fill="#FFFFFF" />
        <path d="M13.8 11.2l-5.1 5.1 3 3L19.8 11.2h-6z" fill="#E4E4E7" />
        <path d="M11.7 19.3l3 3h5.1l-5.1-5.1-3 2.1z" fill="#FF4D5A" />
      </svg>
    );
  }

  // Django "dj" Monogram
  if (key === 'django') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#18181B" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        <path
          d="M10.5 6.5v9.8c-1.4.2-2.6.1-3.4-.4-.9-.6-1.3-1.4-1.3-2.5 0-1.9 1.4-3.1 3.4-3.1v-3.8h1.3zm-1.3 5c-1.2 0-1.9.7-1.9 1.8 0 1 .5 1.6 1.5 1.7h.4v-3.5z"
          fill="#FFFFFF"
        />
        <rect x="13" y="10.4" width="1.6" height="5.5" rx="0.5" fill="#FFFFFF" />
        <circle cx="13.8" cy="7.7" r="1" fill="#FF4D5A" />
      </svg>
    );
  }

  // HTML5 Shield
  if (key.includes('html')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" stroke="#FFFFFF" strokeWidth="1.6" fill="#141418" />
        <path d="M8.5 8h7l-.3 2H10.5l.2 2h4.2l-.5 4.2-2.4.8-2.4-.8-.2-1.8" stroke="#FF4D5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // CSS3 Shield
  if (key.includes('css')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" stroke="#FFFFFF" strokeWidth="1.6" fill="#141418" />
        <path d="M8.5 8.5h7L11 12h4l-.6 4-2.4.8-2.4-.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // TensorFlow 3D Isometric Geometry
  if (key.includes('tensor')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l8.5 4.9v3.6L14 6.7v4.1l3.2 1.8v3.4L14 14.2V22l-2-1.2V2z" fill="#FF4D5A" />
        <path d="M12 2L3.5 6.9v3.6L10 6.7V20.8L12 22V2z" fill="#FFFFFF" />
      </svg>
    );
  }

  // PostgreSQL / MySQL / SQL
  if (key === 'postgresql') {
    return <Database size={size} color="#FFFFFF" strokeWidth={2} />;
  }
  if (key === 'mysql') {
    return <Database size={size} color="#FF4D5A" strokeWidth={2} />;
  }
  if (key === 'sql') {
    return <Database size={size} color="#FFFFFF" strokeWidth={1.9} />;
  }

  // Flask
  if (key === 'flask') {
    return <FlaskConical size={size} color="#FFFFFF" strokeWidth={2} />;
  }

  // Django REST Framework / JSON & Auth / REST APIs
  if (key.includes('rest framework')) {
    return <Braces size={size} color="#FF4D5A" strokeWidth={2} />;
  }
  if (key.includes('json') || key.includes('auth')) {
    return <ShieldCheck size={size} color="#FFFFFF" strokeWidth={2} />;
  }
  if (key.includes('rest api')) {
    return <Globe size={size} color="#FFFFFF" strokeWidth={2} />;
  }

  // Firebase
  if (key.includes('firebase')) {
    return <Flame size={size} color="#FF4D5A" strokeWidth={2} />;
  }

  // Git & GitHub / Workflows / Scikit-learn / LLM
  if (key.includes('git')) {
    return <GitBranch size={size} color="#FFFFFF" strokeWidth={2} />;
  }
  if (key.includes('scikit')) {
    return <Workflow size={size} color="#FFFFFF" strokeWidth={2} />;
  }
  if (key.includes('llm')) {
    return <Sparkles size={size} color="#FF4D5A" strokeWidth={2} />;
  }
  if (key.includes('workflow') || key.includes('requirement')) {
    return <Workflow size={size} color="#FFFFFF" strokeWidth={2} />;
  }

  return <Layers size={size} color="#FFFFFF" strokeWidth={2} />;
}
