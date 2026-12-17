import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';

/**
 * ExperienceWindow.jsx
 * --------------------
 * Renders DAViSE Lab Research Intern & AlphaZ Literary Club timeline
 * cleanly for both Light and Dark modes.
 */
export default function ExperienceWindow() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-700">
        <Briefcase className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Experience & Research
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Machine learning research and campus leadership roles
          </p>
        </div>
      </div>

      <div className="relative space-y-4 pl-4 before:absolute before:bottom-2 before:left-1.5 before:top-2 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-sky-500 before:to-indigo-500">
        {EXPERIENCE.map((exp) => (
          <motion.div
            key={exp.id}
            whileHover={{ x: 2 }}
            className="relative space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
          >
            <span className="absolute -left-[15px] top-5 h-3 w-3 rounded-full border-2 border-white bg-sky-500 dark:border-slate-900 dark:bg-cyan-400" />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {exp.organization}
                </h3>
                <p className="text-xs font-semibold text-sky-700 dark:text-cyan-300">
                  {exp.role}
                </p>
              </div>
              <div className="space-y-1 text-right">
                <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {exp.duration}
                </span>
                {exp.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Sparkles className="h-2.5 w-2.5" /> {exp.badge}
                  </span>
                )}
              </div>
            </div>

            <ul className="list-disc space-y-1.5 pl-4 text-xs text-slate-700 dark:text-slate-300">
              {exp.highlights.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
