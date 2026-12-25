import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  User,
  FolderGit2,
  FileText,
  Cpu,
  Briefcase,
  HeartHandshake,
  Network,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Paperclip,
  Heart,
} from 'lucide-react';

import { PROFILE, WINDOW_META } from './data/portfolioData';
import Background3D from './components/Background3D';
import CustomCursor from './components/CustomCursor';
import DesktopIcon from './components/DesktopIcon';
import WindowFrame from './components/WindowFrame';
import Taskbar from './components/Taskbar';
import KnowledgeNetwork from './components/KnowledgeNetwork';

import AboutWindow from './components/windows/AboutWindow';
import ProjectsFolder from './components/windows/ProjectsFolder';
import ProjectDetailWindow from './components/windows/ProjectDetailWindow';
import ResumeWindow from './components/windows/ResumeWindow';
import ResumeOptionsWindow from './components/windows/ResumeOptionsWindow';
import SkillsWindow from './components/windows/SkillsWindow';
import ExperienceWindow from './components/windows/ExperienceWindow';
import BeyondTechWindow from './components/windows/BeyondTechWindow';

/**
 * App.jsx
 * -------
 * Root OS Desktop controller.
 * Features:
 * 1. Calm, reference-inspired OS Desktop collage (Desktop Icons + Center Portfolio Card + Photo Card)
 * 2. Light / Dark Mode toggle synced to Tailwind's `dark` class
 * 3. Dual Navigation: Desktop Icons vs React Flow Knowledge Network
 * 4. Neon afterglow cursor tail + Ctrl+Shift+P / "neon" Easter egg
 */
const DESKTOP_ICONS = [
  { id: 'about', label: 'About Me', sublabel: 'Profile', icon: User, accent: 'cyan' },
  { id: 'projects', label: 'Projects', sublabel: '5 Apps', icon: FolderGit2, accent: 'purple' },
  { id: 'resume-prompt', label: 'Resume', sublabel: 'CV.pdf', icon: FileText, accent: 'cyan' },
  { id: 'skills', label: 'Skills', sublabel: 'Tech Stack', icon: Cpu, accent: 'pink' },
  { id: 'experience', label: 'Experience', sublabel: 'DAViSE', icon: Briefcase, accent: 'emerald' },
  { id: 'beyond-tech', label: 'Beyond Tech', sublabel: 'Interests', icon: HeartHandshake, accent: 'purple' },
];

export default function App() {
  // Light / Dark theme state (defaults to clean Light sky/meadow aesthetic)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('paridhios-theme') || 'light';
  });

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('paridhios-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Navigation view: 'desktop' or 'network'
  const [viewMode, setViewMode] = useState('desktop');

  // Start clean with no blocking popups; clicking any icon/card/node opens its window
  const [openWindows, setOpenWindows] = useState([]);
  const [topZ, setTopZ] = useState(21);
  const [activeWindowId, setActiveWindowId] = useState(null);

  // Neon afterglow cursor trail + Easter Egg Overdrive state
  const [trailEnabled, setTrailEnabled] = useState(true);
  const [overdrive, setOverdrive] = useState(false);
  const [toast, setToast] = useState('');

  const triggerToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  }, []);

  const openWindow = useCallback((windowId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setOpenWindows((prev) => {
        const exists = prev.find((w) => w.id === windowId);
        if (exists) {
          return prev.map((w) =>
            w.id === windowId ? { ...w, minimized: false, zIndex: nextZ } : w
          );
        }
        return [...prev, { id: windowId, zIndex: nextZ, minimized: false }];
      });
      return nextZ;
    });
    setActiveWindowId(windowId);
  }, []);

  const focusWindow = useCallback((windowId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setOpenWindows((prev) =>
        prev.map((w) => (w.id === windowId ? { ...w, zIndex: nextZ } : w))
      );
      return nextZ;
    });
    setActiveWindowId(windowId);
  }, []);

  const minimizeWindow = useCallback((windowId) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, minimized: true } : w))
    );
  }, []);

  const closeWindow = useCallback((windowId) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== windowId));
  }, []);

  const handleTaskbarSelect = useCallback(
    (windowId) => {
      const win = openWindows.find((w) => w.id === windowId);
      if (!win) return;
      if (win.minimized || activeWindowId !== windowId) {
        openWindow(windowId);
      } else {
        minimizeWindow(windowId);
      }
    },
    [openWindows, activeWindowId, openWindow, minimizeWindow]
  );

  // Easter Egg: Ctrl+Shift+P or typing "neon" amplifies the neon afterglow trail
  const toggleOverdrive = useCallback(() => {
    setOverdrive((prev) => {
      const next = !prev;
      setTrailEnabled(true);
      triggerToast(
        next ? '✨ Neon Afterglow Boost Enabled!' : '🌤️ Standard Glow Trail Restored'
      );
      return next;
    });
  }, [triggerToast]);

  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        toggleOverdrive();
        return;
      }
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-4);
        if (buffer === 'neon') {
          buffer = '';
          toggleOverdrive();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleOverdrive]);

  const renderWindowContent = (id) => {
    switch (id) {
      case 'about':
        return <AboutWindow onOpenWindow={openWindow} />;
      case 'projects':
        return <ProjectsFolder onOpenWindow={openWindow} />;
      case 'resume-prompt':
        return (
          <ResumeOptionsWindow
            onViewOnly={() => openWindow('resume')}
            onClose={() => closeWindow('resume-prompt')}
          />
        );
      case 'resume':
        return <ResumeWindow />;
      case 'skills':
        return <SkillsWindow />;
      case 'experience':
        return <ExperienceWindow />;
      case 'beyond-tech':
        return <BeyondTechWindow />;
      case 'project-supplychain':
      case 'project-forensics':
      case 'project-sanskriti':
      case 'project-aegis':
      case 'project-drowsiness':
        return <ProjectDetailWindow projectId={id} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none">
      {/* Layer 1: Calm Sky & Meadow Desktop Wallpaper (Light / Dark) */}
      <Background3D theme={theme} />

      {/* Layer 2: Neon Afterglow Tail Cursor Effect */}
      <CustomCursor
        theme={theme}
        trailEnabled={trailEnabled}
        overdrive={overdrive}
      />

      {/* Layer 3: Main Surface (Desktop Collage OR Knowledge Network) */}
      <main className="relative z-10 h-full w-full">
        {viewMode === 'desktop' ? (
          <div className="flex h-full flex-col justify-between gap-4 p-4 pb-16 sm:p-6 sm:pb-20 lg:flex-row lg:items-start">
            {/* Left Column: Clean Desktop Shortcut Icons */}
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:flex lg:flex-col lg:flex-wrap lg:max-h-[80vh]">
              {DESKTOP_ICONS.map((item) => (
                <DesktopIcon
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  sublabel={item.sublabel}
                  accent={item.accent}
                  isActive={openWindows.some((w) => w.id === item.id && !w.minimized)}
                  onClick={() => openWindow(item.id)}
                />
              ))}
              <DesktopIcon
                icon={Network}
                label="Knowledge Map"
                sublabel="Node Graph"
                accent="pink"
                isActive={false}
                onClick={() => setViewMode('network')}
              />
            </div>

            {/* Centerpiece: Classic Paint-Style "Portfolio" Welcome Card (inspired by reference image) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mx-auto my-auto hidden w-full max-w-md overflow-hidden rounded-xl border border-slate-300 bg-white/95 shadow-classic-win dark:border-slate-700 dark:bg-slate-900/90 md:block"
            >
              {/* Classic Paint-inspired Titlebar */}
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-sky-500 px-3.5 py-2 text-white dark:from-slate-800 dark:to-cyan-950">
                <span className="font-mono text-xs font-semibold">
                  untitled — Portfolio.exe
                </span>
                <span className="font-mono text-[10px] opacity-90">READY</span>
              </div>

              <div className="space-y-4 p-6 text-center">
                <div className="rounded-lg border border-sky-200 bg-sky-100/70 px-4 py-5 dark:border-cyan-400/25 dark:bg-slate-800/80">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-sky-700 dark:text-cyan-300">
                    Welcome to ParidhiOS
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
                    Portfolio
                  </h1>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {PROFILE.name} • B.Tech CSE, NIT Delhi
                  </p>
                </div>

                {/* Progress bar nod to reference image */}
                <div className="space-y-1.5">
                  <div className="mx-auto h-3 w-56 overflow-hidden rounded border border-slate-400 bg-slate-100 p-0.5 dark:border-slate-600 dark:bg-slate-800">
                    <div className="h-full w-4/5 rounded-sm bg-gradient-to-r from-blue-600 to-cyan-400" />
                  </div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400">
                    SELECT AN ICON OR EXPLORE THE GRAPH
                  </p>
                </div>

                {/* Clean Quick Action Buttons */}
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openWindow('projects')}
                    className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-500/20 dark:text-cyan-200 dark:ring-1 dark:ring-cyan-400/50"
                  >
                    View Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('network')}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-purple-400/40 dark:bg-purple-500/15 dark:text-purple-200"
                  >
                    Knowledge Network
                  </button>
                  <button
                    type="button"
                    onClick={() => openWindow('resume-prompt')}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Resume
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Reference-Inspired Framed Photo & Quick Links Card */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative hidden w-64 shrink-0 rounded-xl border border-slate-300 bg-white/95 p-3 shadow-classic-win dark:border-slate-700 dark:bg-slate-900/90 sm:block"
            >
              {/* Decorative Paperclip Badge */}
              <div className="absolute -right-2 -top-2.5 flex h-7 w-7 rotate-12 items-center justify-center rounded-full border border-slate-300 bg-white shadow dark:border-slate-600 dark:bg-slate-800">
                <Paperclip className="h-3.5 w-3.5 text-slate-600 dark:text-cyan-300" />
              </div>

              {/* Card Header */}
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 text-center font-mono text-[10px] font-bold leading-6 text-white">
                    PG
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                    paridhi.gupta
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openWindow('about')}
                  className="font-mono text-[10px] font-semibold text-sky-600 hover:underline dark:text-cyan-300"
                >
                  About →
                </button>
              </div>

              {/* =====================================================================
                  📸 PROFILE PICTURE FRAME (Set your image path in src/data/portfolioData.js)
                  ===================================================================== */}
              <button
                type="button"
                onClick={() => openWindow('about')}
                className="group block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
                title="Click to open About Me"
              >
                <img
                  src={PROFILE.avatarPath}
                  alt={PROFILE.name}
                  onError={(e) => {
                    e.currentTarget.src = PROFILE.avatarFallback;
                  }}
                  className="h-52 w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
              </button>

              {/* Caption & Direct Links */}
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-200">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                    NIT Delhi • CSE &apos;28
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    CGPA {PROFILE.education.cgpa}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 pt-0.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-slate-200 bg-slate-50 p-1.5 text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title="GitHub"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-slate-200 bg-slate-50 p-1.5 text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title="LinkedIn"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="rounded-md border border-slate-200 bg-slate-50 p-1.5 text-slate-700 transition hover:border-pink-400 hover:text-pink-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title="Email"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://sanskriti-setu-h5hi.onrender.com"
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-1 font-mono text-[10px] font-semibold text-white transition hover:bg-emerald-700"
                    title="Deployed Sanskriti Setu App"
                  >
                    Sanskriti Setu <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <KnowledgeNetwork onOpenWindow={openWindow} theme={theme} />
        )}
      </main>

      {/* Layer 4: Draggable OS Windows */}
      <div className="pointer-events-none fixed inset-0 z-20">
        <AnimatePresence>
          {openWindows.map((win) => {
            const meta = WINDOW_META[win.id];
            if (!meta) return null;
            return (
              <div key={win.id} className="pointer-events-auto">
                <WindowFrame
                  title={meta.title}
                  accent={meta.accent}
                  defaultPos={meta.defaultPos}
                  width={meta.width}
                  height={meta.height}
                  zIndex={win.zIndex}
                  isFocused={activeWindowId === win.id}
                  isMinimized={win.minimized}
                  onFocus={() => focusWindow(win.id)}
                  onMinimize={() => minimizeWindow(win.id)}
                  onClose={() => closeWindow(win.id)}
                >
                  {renderWindowContent(win.id)}
                </WindowFrame>
              </div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Easter Egg Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="fixed left-1/2 top-4 z-[100] -translate-x-1/2 rounded-full border border-sky-300 bg-white/95 px-4 py-1.5 font-mono text-xs font-semibold text-slate-800 shadow-lg dark:border-cyan-400/60 dark:bg-slate-900/95 dark:text-cyan-200"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 5: Persistent Bottom Taskbar with Light/Dark Toggle */}
      <Taskbar
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        openWindows={openWindows}
        activeWindowId={activeWindowId}
        onSelectWindow={handleTaskbarSelect}
        onOpenWindow={openWindow}
        theme={theme}
        onToggleTheme={toggleTheme}
        trailEnabled={trailEnabled}
        onToggleTrail={() => setTrailEnabled((prev) => !prev)}
      />
    </div>
  );
}
