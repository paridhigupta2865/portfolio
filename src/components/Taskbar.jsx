import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor,
  Network,
  Sun,
  Moon,
  Sparkles,
  User,
  FolderGit2,
  FileText,
  Cpu,
  Briefcase,
  HeartHandshake,
  LayoutGrid,
} from 'lucide-react';
import { WINDOW_META } from '../data/portfolioData';

/**
 * Taskbar.jsx
 * -----------
 * Classic-inspired bottom OS taskbar with:
 * - Start Menu button
 * - Desktop / Knowledge Network switcher
 * - Open window tabs
 * - Light / Dark Mode toggle
 * - Neon cursor trail toggle & live clock
 */
const QUICK_MENU_ITEMS = [
  { id: 'about', label: 'About Me', icon: User },
  { id: 'projects', label: 'Projects Folder', icon: FolderGit2 },
  { id: 'resume-prompt', label: 'Resume (CV.pdf)', icon: FileText },
  { id: 'skills', label: 'Skills & Tech', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'beyond-tech', label: 'Beyond Tech', icon: HeartHandshake },
];

export default function Taskbar({
  viewMode,
  onToggleViewMode,
  openWindows,
  activeWindowId,
  onSelectWindow,
  onOpenWindow,
  theme,
  onToggleTheme,
  trailEnabled,
  onToggleTrail,
}) {
  const [startOpen, setStartOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      {/* Start Menu Popover */}
      <AnimatePresence>
        {startOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            className="mb-2 ml-3 w-64 rounded-xl border border-slate-300 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
          >
            <div className="mb-2 border-b border-slate-200 pb-2 dark:border-slate-700">
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                ParidhiOS
              </p>
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                NIT Delhi • CSE Portfolio
              </p>
            </div>
            <div className="space-y-1">
              {QUICK_MENU_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onOpenWindow(id);
                    setStartOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom OS Taskbar Strip */}
      <div className="flex items-center justify-between gap-2 border-t border-blue-400/50 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 px-2.5 py-1.5 text-white shadow-lg dark:border-slate-700 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Left: Start Button + Dual Navigation Switcher */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStartOpen((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-emerald-400 to-emerald-600 px-3 py-1.5 font-display text-xs font-bold text-white shadow transition hover:brightness-105"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Start</span>
          </button>

          <div className="flex items-center rounded-lg bg-black/20 p-0.5">
            <button
              type="button"
              onClick={() => onToggleViewMode('desktop')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                viewMode === 'desktop'
                  ? 'bg-white text-blue-700 shadow-sm dark:bg-cyan-500/25 dark:text-cyan-200'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleViewMode('network')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                viewMode === 'network'
                  ? 'bg-white text-indigo-700 shadow-sm dark:bg-purple-500/30 dark:text-purple-200'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Knowledge Network</span>
            </button>
          </div>
        </div>

        {/* Center: Active Window Tabs */}
        <div className="os-scroll flex flex-1 items-center gap-1.5 overflow-x-auto px-1">
          {openWindows.map((win) => {
            const meta = WINDOW_META[win.id];
            const isCurrent = activeWindowId === win.id && !win.minimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onSelectWindow(win.id)}
                className={`shrink-0 rounded-md px-3 py-1 font-mono text-xs transition ${
                  isCurrent
                    ? 'bg-white text-blue-800 font-semibold shadow-sm dark:bg-cyan-500/20 dark:text-cyan-200 dark:ring-1 dark:ring-cyan-400/50'
                    : win.minimized
                    ? 'bg-white/10 text-white/70 hover:bg-white/20'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {meta?.shortLabel || win.id}
              </button>
            );
          })}
        </div>

        {/* Right: Light/Dark Mode Toggle + Neon Afterglow Toggle + Clock */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTrail}
            title="Toggle Neon Afterglow Cursor Trail"
            className={`flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] transition ${
              trailEnabled
                ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-300/60'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Glow Trail</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            className="flex items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/25"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <span className="hidden rounded-md bg-black/20 px-2.5 py-1 font-mono text-xs sm:inline">
            {timeStr}
          </span>
        </div>
      </div>
    </div>
  );
}
