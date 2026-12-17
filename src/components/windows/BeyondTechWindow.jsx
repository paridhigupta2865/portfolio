import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, PenTool, Palette, Compass, Activity } from 'lucide-react';
import { BEYOND_TECH } from '../../data/portfolioData';

/**
 * BeyondTechWindow.jsx
 * --------------------
 * Highlights creative, literary, cultural, and public-health interests
 * cleanly in both Light and Dark modes.
 */
const CARD_ICONS = [PenTool, Palette, Compass, Activity];

export default function BeyondTechWindow() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-700">
        <HeartHandshake className="h-5 w-5 text-indigo-600 dark:text-purple-400" />
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Beyond Tech & Creative Interests
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Where writing, visual design, heritage, and public health intersect
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {BEYOND_TECH.map((item, idx) => {
          const Icon = CARD_ICONS[idx % CARD_ICONS.length];
          return (
            <motion.div
              key={item.title}
              whileHover={{ y: -2 }}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-cyan-400/50"
            >
              <div className="mb-2.5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-white/10 dark:text-cyan-300">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[10px] font-medium text-indigo-600 dark:text-purple-300">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
