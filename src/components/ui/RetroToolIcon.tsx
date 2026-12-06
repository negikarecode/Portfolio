import React from 'react';
import { ToolIconType } from '../../types';

interface RetroToolIconProps {
  name: string;
  iconType: ToolIconType;
  delayMs?: number;
  isVisible?: boolean;
  layout?: 'vertical' | 'horizontal';
}

export const RetroToolIcon: React.FC<RetroToolIconProps> = ({
  name,
  iconType,
  delayMs = 0,
  isVisible = true,
  layout = 'horizontal',
}) => {
  const sizeClass = layout === 'horizontal' ? 'w-10 h-10 shrink-0' : 'w-12 h-12 shrink-0';

  const renderBadge = () => {
    switch (iconType) {
      case 'python':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FEF3C7] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-base font-bold text-[#D97706]">Py</span>
          </div>
        );
      case 'typescript':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#DBEAFE] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-sm font-bold text-[#1D4ED8]">TS</span>
          </div>
        );
      case 'nodejs':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#DCFCE7] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#15803D]">JS+</span>
          </div>
        );
      case 'cpp':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#E0E7FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#3730A3]">C++</span>
          </div>
        );
      case 'sql':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#EFF6FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#2563EB]">SQL</span>
          </div>
        );
      case 'bash':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#1A2216] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#EFA072]">$_</span>
          </div>
        );
      case 'fastapi':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#CCFBF1] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
              <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
            </svg>
          </div>
        );
      case 'express':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#F3F4F6] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-sm font-bold text-olive-900">Ex</span>
          </div>
        );
      case 'websockets':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#F3E8FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#7E22CE]">WS</span>
          </div>
        );
      case 'api':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FDF4FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#C026D3]">API</span>
          </div>
        );
      case 'django':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#DCFCE7] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-serif text-base font-bold text-[#15803D]">dj</span>
          </div>
        );
      case 'sqlalchemy':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FFE4E6] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#BE123C]">SA</span>
          </div>
        );
      case 'react':
        return (
          <div className={`${sizeClass} rounded-full bg-[#E0F2FE] border-2 border-olive-900 flex items-center justify-center text-[#0284C7] shadow-xs`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 animate-spin-slow" aria-hidden="true">
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>
        );
      case 'nextjs':
        return (
          <div className={`${sizeClass} rounded-full bg-[#222B1E] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-sm font-bold text-[#F4EEDB]">NX</span>
          </div>
        );
      case 'postgresql':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#DBEAFE] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#1E40AF]">PG</span>
          </div>
        );
      case 'redis':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FEE2E2] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#B91C1C]">RD</span>
          </div>
        );
      case 'mysql':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#EFF6FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#2563EB]">DB</span>
          </div>
        );
      case 'docker':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#E0F2FE] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
              <rect x="3" y="10" width="4" height="4" />
              <rect x="8" y="10" width="4" height="4" />
              <rect x="13" y="10" width="4" height="4" />
              <rect x="8" y="5" width="4" height="4" />
              <rect x="13" y="5" width="4" height="4" />
              <path d="M2 15h19c-.5 3.5-3.5 6-8.5 6C6.5 21 2.5 18.5 2 15z" />
            </svg>
          </div>
        );
      case 'nginx':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#DCFCE7] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-sm font-bold text-[#166534]">N</span>
          </div>
        );
      case 'prometheus':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FFEDD5] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#C2410C]">PM</span>
          </div>
        );
      case 'grafana':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FEF3C7] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#B45309]">GF</span>
          </div>
        );
      case 'linux':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#F4EEDB] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-olive-900">~/</span>
          </div>
        );
      case 'git':
        return (
          <div className={`${sizeClass} rounded-full bg-[#2B2D42] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <svg viewBox="0 0 24 24" fill="#FFFFFF" className="w-5 h-5" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
            </svg>
          </div>
        );
      case 'javascript':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FEF08A] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-base font-bold text-olive-900">JS</span>
          </div>
        );
      case 'shopify':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#ECFDF5] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#059669]">SH</span>
          </div>
        );
      case 'html':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#FEE2E2] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#DC2626]">&lt;/&gt;</span>
          </div>
        );
      case 'tailwind':
        return (
          <div className={`${sizeClass} rounded-xl bg-[#E0F2FE] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-xs font-bold text-[#0284C7]">TW</span>
          </div>
        );
      case 'vscode':
      default:
        return (
          <div className={`${sizeClass} rounded-xl bg-[#E0E7FF] border-2 border-olive-900 flex items-center justify-center shadow-xs`}>
            <span className="font-mono text-sm font-bold text-[#4F46E5]">&gt;_</span>
          </div>
        );
    }
  };

  if (layout === 'horizontal') {
    return (
      <div
        className="flex items-center gap-3 p-2.5 rounded-md bg-olive-50/75 border border-olive-900/20 hover:border-olive-900 hover:bg-white transition-colors group cursor-default select-none will-change-transform min-w-0 h-full"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(4px)',
          transitionProperty: 'opacity, transform, border-color, background-color',
          transitionDuration: '240ms',
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          transitionDelay: `${delayMs}ms`,
        }}
      >
        <div
          className="transition-transform duration-150 group-hover:scale-105 group-hover:-translate-y-0.5 shrink-0"
          style={{ transitionTimingFunction: 'var(--ease-bounce)' }}
        >
          {renderBadge()}
        </div>
        <span className="font-mono text-xs font-semibold text-olive-900 leading-snug break-words min-w-0 group-hover:text-copper transition-colors">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center gap-2 group cursor-default select-none will-change-transform"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(4px)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '240ms',
        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      <div
        className="transition-transform duration-150 group-hover:scale-110 group-hover:-translate-y-1.5"
        style={{ transitionTimingFunction: 'var(--ease-bounce)' }}
      >
        {renderBadge()}
      </div>
      <span className="font-mono text-xs font-medium text-olive-800 text-center tracking-tight group-hover:text-copper transition-colors">
        {name}
      </span>
    </div>
  );
};
