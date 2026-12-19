import React from 'react';
import { FileText, Eye, Download } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

/**
 * ResumeOptionsWindow.jsx
 * -----------------------
 * Compact OS dialog window giving visitors a neat choice:
 * - "View Only": opens the interactive Resume Viewer window
 * - "Download PDF": downloads the latest resume from Google Drive
 */
export default function ResumeOptionsWindow({ onViewOnly, onClose }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Paridhi_Gupta_CV.pdf
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Choose to preview in-browser or download a copy
          </p>
        </div>
      </div>

      {/* Compact Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            onViewOnly();
            onClose();
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-200"
        >
          <Eye className="h-3.5 w-3.5" />
          View Only
        </button>

        <a
          href={PROFILE.resumeDriveUrl}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:bg-cyan-500/25 dark:text-cyan-200 dark:ring-1 dark:ring-cyan-400/50 dark:hover:bg-cyan-500/35"
        >
          <Download className="h-3.5 w-3.5" />
          Download PDF
        </a>
      </div>
    </div>
  );
}
