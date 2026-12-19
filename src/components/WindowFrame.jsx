import React, { useEffect, useRef, useState } from 'react';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import { Minus, Maximize2, Minimize2, X } from 'lucide-react';

/**
 * WindowFrame.jsx
 * ---------------
 * Clean, neat draggable OS window inspired by classic desktop windows.
 * Supports Light & Dark modes, subtle 3D entrance animation, focus-on-click,
 * minimize, maximize/restore, and mobile responsiveness.
 */
const TITLEBAR_THEME = {
  cyan: 'from-blue-600 to-sky-500 dark:from-slate-800 dark:to-cyan-950',
  purple: 'from-indigo-600 to-purple-500 dark:from-slate-800 dark:to-purple-950',
  pink: 'from-sky-600 to-indigo-500 dark:from-slate-800 dark:to-pink-950',
  emerald: 'from-teal-600 to-emerald-500 dark:from-slate-800 dark:to-emerald-950',
};

export default function WindowFrame({
  title,
  accent = 'cyan',
  defaultPos = { x: 160, y: 60 },
  width = 660,
  height,
  zIndex = 20,
  isFocused = false,
  isMinimized = false,
  onFocus,
  onMinimize,
  onClose,
  children,
}) {
  const nodeRef = useRef(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMinimized) return null;

  const fullScreenMode = isMaximized || isMobile;

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".window-drag-handle"
      defaultPosition={defaultPos}
      disabled={fullScreenMode}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        onMouseDown={onFocus}
        style={{
          zIndex,
          width: fullScreenMode ? 'calc(100vw - 16px)' : `${width}px`,
          maxWidth: 'calc(100vw - 16px)',
          position: 'fixed',
          top: fullScreenMode ? '8px' : undefined,
          left: fullScreenMode ? '8px' : undefined,
        }}
        className="perspective-3d"
      >
        <motion.div
          // Gentle, neat 3D entrance animation
          initial={{ opacity: 0, scale: 0.95, rotateX: -4, y: 12 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className={`flex flex-col overflow-hidden rounded-xl border bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl transition-shadow duration-200 ${
            isFocused
              ? 'border-sky-400/80 dark:border-cyan-400/60 shadow-classic-win dark:shadow-neon-cyan'
              : 'border-slate-300 dark:border-slate-700/80 shadow-lg'
          }`}
          style={{
            height: isMaximized
              ? 'calc(100vh - 76px)'
              : height || (isMobile ? 'calc(100vh - 76px)' : 'min(74vh, 560px)'),
          }}
        >
          {/* Classic-inspired clean OS Titlebar */}
          <div
            className={`window-drag-handle flex select-none items-center justify-between bg-gradient-to-r px-3.5 py-2 text-white cursor-grab active:cursor-grabbing ${
              TITLEBAR_THEME[accent] || TITLEBAR_THEME.cyan
            }`}
          >
            <span className="font-mono text-xs font-semibold tracking-wide truncate">
              {title}
            </span>

            {/* Crisp square classic window control buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onMinimize();
                }}
                className="flex h-6 w-6 items-center justify-center rounded bg-white/15 hover:bg-white/30 transition"
                title="Minimize"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              {!isMobile && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMaximized((prev) => !prev);
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded bg-white/15 hover:bg-white/30 transition"
                  title={isMaximized ? 'Restore' : 'Maximize'}
                >
                  {isMaximized ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="flex h-6 w-6 items-center justify-center rounded bg-rose-500/80 hover:bg-rose-500 transition"
                title="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Scrollable Window Body */}
          <div className="os-scroll flex-1 overflow-y-auto p-5 text-slate-800 dark:text-slate-100">
            {children}
          </div>
        </motion.div>
      </div>
    </Draggable>
  );
}
