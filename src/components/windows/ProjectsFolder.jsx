import React from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

/**
 * ProjectsFolder.jsx
 * ------------------
 * Explorer view for Paridhi's projects.
 * Shows both GitHub links and the deployed Sanskriti Setu Live Demo link directly,
 * and opens each Individual Project Window on click.
 */
export default function ProjectsFolder({ onOpenWindow }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-indigo-600 dark:text-purple-400" />
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              /Desktop/Projects
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any project card to inspect details or launch live links
            </p>
          </div>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {PROJECTS.length} projects
        </span>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            onClick={() => onOpenWindow(project.id)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-400 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/75 dark:hover:border-cyan-400/60"
          >
            {/* Graphic Banner */}
            <div className="relative h-36 overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-slate-700">
              <img
                src={project.image}
                alt={project.shortTitle}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-2.5 top-2.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {project.date}
              </span>
            </div>

            <div className="space-y-3 p-4">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-cyan-300">
                  {project.shortTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {project.subtitle}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Card Action Links: Open Details, GitHub, and Live Deployed App */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-700/70">
                <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-cyan-300">
                  Details <ArrowUpRight className="h-3.5 w-3.5" />
                </span>

                <div className="flex items-center gap-3">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:underline dark:text-emerald-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live App
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
