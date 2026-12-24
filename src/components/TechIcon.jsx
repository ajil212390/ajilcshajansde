import React from 'react';
import { Globe, Layers, Sparkles, Workflow } from 'lucide-react';

/**
 * Renders official Devicon SVG logos from /tech/*.svg for languages,
 * frameworks, databases, and tools, with crisp contrast treatment on dark cards.
 */
const ICON_MAP = {
  python: { src: '/tech/python.svg' },
  javascript: { src: '/tech/javascript.svg' },
  dart: { src: '/tech/dart.svg' },
  sql: { src: '/tech/sqldeveloper.svg' },
  c: { src: '/tech/c.svg' },
  django: { src: '/tech/django.svg', filter: 'brightness(2.8) saturate(1.4)' },
  'django rest framework': { src: '/tech/djangorest.svg', lightChip: true },
  flask: { src: '/tech/flask.svg', filter: 'invert(1) brightness(1.05)' },
  'json & auth': { src: '/tech/json.svg', lightChip: true },
  'react.js': { src: '/tech/react.svg' },
  flutter: { src: '/tech/flutter.svg' },
  html5: { src: '/tech/html5.svg' },
  css3: { src: '/tech/css3.svg' },
  'firebase messaging': { src: '/tech/firebase.svg' },
  mysql: { src: '/tech/mysql.svg' },
  postgresql: { src: '/tech/postgresql.svg' },
  tensorflow: { src: '/tech/tensorflow.svg' },
  'scikit-learn': { src: '/tech/scikitlearn.svg', lightChip: true },
  'git & github': { src: '/tech/git.svg' },
};

export default function TechIcon({ name, size = 16 }) {
  const key = (name || '').toLowerCase();
  const entry = ICON_MAP[key];

  if (entry) {
    if (entry.lightChip) {
      return (
        <span
          style={{
            width: size + 4,
            height: size + 4,
            borderRadius: 5,
            background: '#F4F4F5',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2,
            flexShrink: 0,
          }}
        >
          <img
            src={entry.src}
            alt=""
            width={size - 1}
            height={size - 1}
            style={{ width: size - 1, height: size - 1, objectFit: 'contain', display: 'block' }}
          />
        </span>
      );
    }

    return (
      <img
        src={entry.src}
        alt=""
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
          filter: entry.filter || 'none',
        }}
      />
    );
  }

  if (key.includes('rest api')) return <Globe size={size} color="#60A5FA" strokeWidth={2} />;
  if (key.includes('llm')) return <Sparkles size={size} color="#F59E0B" strokeWidth={2} />;
  if (key.includes('workflow') || key.includes('requirement')) {
    return <Workflow size={size} color="#A78BFA" strokeWidth={2} />;
  }
  return <Layers size={size} color="#E4E4E7" strokeWidth={2} />;
}
