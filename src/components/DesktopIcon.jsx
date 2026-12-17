import React from 'react';
import { motion } from 'framer-motion';

/**
 * DesktopIcon.jsx
 * ---------------
 * Clean OS desktop shortcut tile with subtle 3D tilt and soft neon hover glow.
 * Legible on both bright sky/meadow Light Mode and midnight Dark Mode.
 */
const ICON_COLORS = {
  cyan: 'text-sky-600 dark:text-cyan-300 border-sky-200 dark:border-cyan-400/35',
  purple: 'text-indigo-600 dark:text-purple-300 border-indigo-200 dark:border-purple-400/35',
  pink: 'text-pink-600 dark:text-pink-300 border-pink-200 dark:border-pink-400/35',
  emerald: 'text-emerald-600 dark:text-emerald-300 border-emerald-200 dark:border-emerald-400/35',
};

export default function DesktopIcon({
  icon: Icon,
  label,
  sublabel,
  accent = 'cyan',
  isActive,
  onClick,
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.05, rotateX: 5, rotateY: -5 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="group flex w-24 flex-col items-center gap-1.5 rounded-2xl p-2 text-center transition-colors hover:bg-white/25 dark:hover:bg-white/10 focus:outline-none"
    >
      {/* Clean glass/classic icon tile */}
      <div
        className={`flex h-13 w-13 h-14 w-14 items-center justify-center rounded-2xl border bg-white/90 dark:bg-slate-900/85 shadow-md backdrop-blur-md transition-all duration-200 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.45)] ${
          ICON_COLORS[accent] || ICON_COLORS.cyan
        } ${isActive ? 'ring-2 ring-sky-400 dark:ring-cyan-400' : ''}`}
      >
        <Icon className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
      </div>

      {/* High-contrast desktop icon label */}
      <div className="rounded-md bg-slate-900/55 px-2 py-0.5 backdrop-blur-sm">
        <p className="font-display text-[11px] font-semibold leading-tight text-white">
          {label}
        </p>
        {sublabel && (
          <p className="font-mono text-[9.5px] text-sky-100/90">{sublabel}</p>
        )}
      </div>
    </motion.button>
  );
}
