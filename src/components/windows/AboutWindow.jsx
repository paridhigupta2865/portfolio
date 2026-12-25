import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Phone, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

/**
 * AboutWindow.jsx
 * ---------------
 * Displays Paridhi Gupta's framed photo, bio, NIT Delhi B.Tech CSE details,
 * coursework tags, and clickable contact links.
 * Supports both Light and Dark modes cleanly.
 */
export default function AboutWindow({ onOpenWindow }) {
  const { education } = PROFILE;

  return (
    <div className="space-y-5">
      {/* Top Profile Card with Paridhi's Photo */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-700 dark:bg-slate-800/60 sm:flex-row sm:items-center">
        <motion.div
          whileHover={{ rotateY: 6, scale: 1.03 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-sky-400/70 bg-white shadow-md dark:border-cyan-400/60"
        >
          {/* Photo loaded from PROFILE.avatarPath in src/data/portfolioData.js */}
          <img
            src={PROFILE.avatarPath}
            alt={PROFILE.name}
            onError={(e) => {
              e.currentTarget.src = PROFILE.avatarFallback;
            }}
            className="h-full w-full object-cover object-top"
          />
        </motion.div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-800 dark:border-cyan-400/40 dark:bg-cyan-400/15 dark:text-cyan-300">
              <Sparkles className="h-3 w-3" /> NIT Delhi
            </span>
          </div>
          <p className="text-xs font-semibold text-indigo-600 dark:text-purple-300">
            {PROFILE.tagline}
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.bio}
          </p>
        </div>
      </div>

      {/* Contact Links */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <a
          href={`mailto:${PROFILE.email}`}
          className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-200"
        >
          <Mail className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
          <span className="truncate">{PROFILE.email}</span>
        </a>
        <a
          href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
          className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-emerald-400"
        >
          <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{PROFILE.phone}</span>
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-purple-400"
        >
          <Linkedin className="h-4 w-4 text-indigo-600 dark:text-purple-400" />
          <span>LinkedIn Profile</span>
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-pink-400"
        >
          <Github className="h-4 w-4 text-slate-800 dark:text-pink-400" />
          <span>GitHub (@paridhigupta2865)</span>
        </a>
      </div>

      {/* Education Details */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-700 dark:bg-slate-800/60">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-purple-400" />
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {education.institution}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {education.degree}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {education.duration}
            </span>
            <span className="mt-1 inline-block rounded-md bg-indigo-100 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:bg-purple-500/20 dark:text-purple-200">
              CGPA: {education.cgpa}
            </span>
          </div>
        </div>

        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Relevant Coursework
          </p>
          <div className="flex flex-wrap gap-1.5">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Navigation Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onOpenWindow('projects')}
          className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-cyan-500/20 dark:text-cyan-200 dark:ring-1 dark:ring-cyan-400/50 dark:hover:bg-cyan-500/30"
        >
          Explore Projects →
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('resume-prompt')}
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-purple-400/40 dark:bg-purple-500/15 dark:text-purple-200 dark:hover:bg-purple-500/25"
        >
          Open Resume →
        </button>
      </div>
    </div>
  );
}
