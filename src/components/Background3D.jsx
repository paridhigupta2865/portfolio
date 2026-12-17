import React from 'react';

/**
 * Background3D.jsx
 * ----------------
 * Calm, non-distracting OS desktop wallpaper inspired by classic sky & meadow hills.
 * Automatically adapts between:
 *  - Light Mode: Crisp sky blue, soft drifting clouds, and gentle sunlit green hills.
 *  - Dark Mode:  Tranquil midnight twilight gradient and subtle emerald-slate hills.
 */
export default function Background3D({ theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-b from-[#070b1a] via-[#0f172a] to-[#13203d]'
          : 'bg-gradient-to-b from-[#3b91e8] via-[#7cc4ff] to-[#dff2ff]'
      }`}
    >
      {/* Subtle Sunlight / Moonlight Ambient Glow */}
      <div
        className={`absolute right-16 top-10 h-56 w-56 rounded-full blur-[90px] transition-all duration-700 ${
          isDark ? 'bg-indigo-500/20' : 'bg-yellow-200/55'
        }`}
      />

      {/* Soft Drifting Clouds (Calm, low-contrast motion) */}
      <div className="cloud-float-slow absolute left-[10%] top-[10%] opacity-80 dark:opacity-15">
        <div className="h-14 w-44 rounded-full bg-white/80 blur-[1px]" />
        <div className="-mt-9 ml-8 h-16 w-24 rounded-full bg-white/85 blur-[1px]" />
      </div>

      <div className="cloud-float-slower absolute right-[18%] top-[16%] opacity-75 dark:opacity-10">
        <div className="h-12 w-52 rounded-full bg-white/75 blur-[1px]" />
        <div className="-mt-8 ml-16 h-14 w-28 rounded-full bg-white/80 blur-[1px]" />
      </div>

      {/* Subtle Night Stars (Only visible in Dark Mode) */}
      {isDark && (
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(1.5px 1.5px at 20% 25%, #e2e8f0 100%, transparent), radial-gradient(1.2px 1.2px at 68% 18%, #7dd3fc 100%, transparent), radial-gradient(1.5px 1.5px at 84% 34%, #c4b5fd 100%, transparent), radial-gradient(1px 1px at 42% 14%, #ffffff 100%, transparent)',
          }}
        />
      )}

      {/* Rolling Horizon Hills (Reference-inspired classic desktop landscape) */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[34vh] w-full transition-opacity duration-500"
      >
        <defs>
          <linearGradient id="backHillLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#123026' : '#6cc23a'} />
            <stop offset="100%" stopColor={isDark ? '#0b1d17' : '#3d8b1b'} />
          </linearGradient>
          <linearGradient id="frontHillLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#0f2820' : '#58ad29'} />
            <stop offset="100%" stopColor={isDark ? '#071510' : '#2f6e13'} />
          </linearGradient>
        </defs>

        {/* Back gentle hill */}
        <path
          d="M0,180 C320,90 680,220 1040,140 C1230,98 1350,120 1440,150 L1440,320 L0,320 Z"
          fill="url(#backHillLight)"
        />
        {/* Foreground sweeping hill */}
        <path
          d="M0,225 C280,165 620,140 960,210 C1180,255 1340,215 1440,190 L1440,320 L0,320 Z"
          fill="url(#frontHillLight)"
        />
      </svg>
    </div>
  );
}
