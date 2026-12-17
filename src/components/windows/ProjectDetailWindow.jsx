import React from 'react';
import { ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

/**
 * ProjectDetailWindow.jsx
 * -----------------------
 * Displays an Individual Project Window (`Aegis AI` or `Sanskriti Setu`)
 * with preview banner, KPIs, architecture highlights, tech stack,
 * GitHub link, and deployed Live Demo link.
 */
export default function ProjectDetailWindow({ projectId }) {
  const project = PROJECTS.find((p) => p.id === projectId);

  if (!project) {
    return <p className="text-sm text-slate-500">Project not found.</p>;
  }

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-700">
        <img
          src={project.image}
          alt={project.title}
          className="h-auto w-full object-cover"
        />
      </div>

      {/* Title + External Links */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-300">
            {project.date} • Featured Project
          </span>
          <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            {project.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:border-cyan-400"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-200 dark:ring-1 dark:ring-emerald-400/50"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-2.5">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-700 dark:bg-slate-800/70"
          >
            <p className="font-display text-lg font-bold text-sky-700 dark:text-cyan-300">
              {metric.value}
            </p>
            <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* Highlights */}
      <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Architecture & Implementation
        </p>
        <ul className="space-y-2">
          {project.highlights.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-purple-400" />
          Tech Stack
        </div>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs text-sky-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
