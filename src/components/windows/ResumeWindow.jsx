import React from 'react';
import { ExternalLink, Mail, Phone, Github, Linkedin, Award, Download } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  SKILLS,
} from '../../data/portfolioData';

/**
 * ResumeWindow.jsx
 * ----------------
 * Clean interactive Resume Viewer matching Paridhi Gupta's LaTeX CV,
 * styled for crisp readability in both Light and Dark modes.
 */
export default function ResumeWindow() {
  return (
    <div className="space-y-5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-700 dark:bg-slate-800/70">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          {PROFILE.name}
        </h2>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-sky-700 dark:text-cyan-300">
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:underline">
            <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1 hover:underline">
            <Phone className="h-3.5 w-3.5" /> {PROFILE.phone}
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
            <Linkedin className="h-3.5 w-3.5" /> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
            <Github className="h-3.5 w-3.5" /> GitHub
          </a>
        </div>
        {/*Download Button */}
        <div className="mt-3 flex justify-center">
          <a
            href={PROFILE.resumeDriveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:bg-cyan-500/20 dark:text-cyan-200 dark:ring-1 dark:ring-cyan-400/50 dark:hover:bg-cyan-500/30"
          >
            <Download className="h-2.5 w-2.5" />
            Download PDF
          </a>
        </div>
      </div>


      {/* Education */}
      <section className="space-y-1.5">
        <h3 className="border-b border-slate-300 pb-1 font-display text-sm font-bold uppercase tracking-wider text-sky-700 dark:border-cyan-400/30 dark:text-cyan-300">
          Education
        </h3>
        <div className="flex flex-wrap justify-between gap-2 pt-1">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{PROFILE.education.institution}</p>
            <p className="italic text-slate-600 dark:text-slate-300">{PROFILE.education.degree}</p>
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {PROFILE.education.duration}
          </span>
        </div>
        <p>
          <strong className="text-slate-900 dark:text-white">CGPA:</strong> {PROFILE.education.cgpa}
        </p>
        <p>
          <strong className="text-slate-900 dark:text-white">Coursework:</strong>{' '}
          {PROFILE.education.coursework.join(', ')}
        </p>
      </section>

      {/* Experience */}
      <section className="space-y-3">
        <h3 className="border-b border-slate-300 pb-1 font-display text-sm font-bold uppercase tracking-wider text-sky-700 dark:border-cyan-400/30 dark:text-cyan-300">
          Experience
        </h3>
        {EXPERIENCE.map((exp) => (
          <div key={exp.id} className="space-y-1">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{exp.organization}</p>
                <p className="italic text-slate-600 dark:text-slate-300">{exp.role}</p>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {exp.duration}
              </span>
            </div>
            <ul className="list-disc space-y-0.5 pl-4">
              {exp.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="space-y-3">
        <h3 className="border-b border-slate-300 pb-1 font-display text-sm font-bold uppercase tracking-wider text-sky-700 dark:border-cyan-400/30 dark:text-cyan-300">
          Projects
        </h3>
        {PROJECTS.map((proj) => (
          <div key={proj.id} className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">{proj.title}</p>
                {proj.liveDemo && (
                  <a
                    href={proj.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-semibold text-emerald-600 hover:underline dark:text-emerald-300"
                  >
                    Live Demo <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {proj.date}
              </span>
            </div>
            <ul className="list-disc space-y-0.5 pl-4">
              {proj.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
              <li>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-sky-700 hover:underline dark:text-cyan-300"
                >
                  GitHub Repository ↗
                </a>
              </li>
            </ul>
          </div>
        ))}
      </section>

      {/* Certifications */}
      <section className="space-y-1.5">
        <h3 className="border-b border-slate-300 pb-1 font-display text-sm font-bold uppercase tracking-wider text-sky-700 dark:border-cyan-400/30 dark:text-cyan-300">
          Certifications
        </h3>
        {CERTIFICATIONS.map((cert) => (
          <a
            key={cert.title}
            href={cert.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:underline dark:text-purple-300"
          >
            <Award className="h-4 w-4" />
            {cert.title} — {cert.issuer} <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </section>

      {/* Technologies */}
      <section className="space-y-1.5">
        <h3 className="border-b border-slate-300 pb-1 font-display text-sm font-bold uppercase tracking-wider text-sky-700 dark:border-cyan-400/30 dark:text-cyan-300">
          Technologies
        </h3>
        <div className="space-y-1">
          {SKILLS.map((group) => (
            <p key={group.category}>
              <strong className="text-slate-900 dark:text-white">{group.category}:</strong>{' '}
              {group.items.join(', ')}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
