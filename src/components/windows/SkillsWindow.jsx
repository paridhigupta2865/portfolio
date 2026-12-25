import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Award, ExternalLink, Compass } from 'lucide-react';
import { SKILLS, EXPERTISE, CERTIFICATIONS } from '../../data/portfolioData';

/**
 * SkillsWindow.jsx
 * ----------------
 * Displays:
 * 1. Core Areas of Expertise
 * 2. Technical Skills & Tech Stack across 14 categories
 * 3. Verified Coursera Certification
 */
const ACCENT_PILL = {
  cyan: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:text-cyan-200',
  purple: 'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-purple-400/35 dark:bg-purple-400/10 dark:text-purple-200',
  pink: 'border-pink-200 bg-pink-50 text-pink-800 dark:border-pink-400/35 dark:bg-pink-400/10 dark:text-pink-200',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-400/10 dark:text-emerald-200',
};

export default function SkillsWindow() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-700">
        <Cpu className="h-5 w-5 text-indigo-600 dark:text-pink-400" />
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Technical Skills &amp; Core Expertise
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Full-stack engineering, AI/ML, computer vision, RAG, IoT, and quantum tools
          </p>
        </div>
      </div>

      {/* Core Areas of Expertise */}
      <div className="space-y-2 rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-3.5 dark:border-purple-400/30 dark:bg-purple-500/10">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-purple-300">
          <Compass className="h-3.5 w-3.5" />
          Core Areas of Expertise
        </div>
        <div className="flex flex-wrap gap-1.5">
          {EXPERTISE.map((area) => (
            <span
              key={area}
              className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-800 dark:border-purple-400/30 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* 14 Technical Skill Categories */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SKILLS.map((group) => (
          <motion.div
            key={group.category}
            whileHover={{ y: -2 }}
            className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70"
          >
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] ${
                    ACCENT_PILL[group.accent] || ACCENT_PILL.cyan
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Verified Certifications */}
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Verified Certification
        </p>
        {CERTIFICATIONS.map((cert) => (
          <a
            key={cert.title}
            href={cert.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 transition hover:border-indigo-400 dark:border-purple-400/40 dark:bg-purple-500/10 dark:hover:border-purple-300"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-purple-500/20 dark:text-purple-300">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </p>
                <p className="text-xs text-indigo-700 dark:text-purple-200">
                  {cert.issuer}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-indigo-600 dark:text-purple-300" />
          </a>
        ))}
      </div>
    </div>
  );
}
