import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { BenchmarkChart } from './BenchmarkChart';
import { GitHubIcon } from './SocialIcons';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.thumbnail, caption: project.tagline }];

  const currentMedia = gallery[activeImageIdx] ?? gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0C1220] border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-7 py-4 bg-white/90 dark:bg-[#0C1220]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {project.contextLabel}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Media Preview & Gallery Switcher */}
          <div>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950">
              <img
                src={currentMedia.src}
                alt={currentMedia.caption}
                className="w-full max-h-[380px] object-contain mx-auto"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {currentMedia.caption}
            </p>
            {gallery.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {gallery.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                      idx === activeImageIdx
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50'
                    }`}
                  >
                    View {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Academic / Scope Disclaimer if applicable */}
          {project.disclaimer && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{project.disclaimer}</span>
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Interactive Benchmark / Comparison Chart */}
          {project.visualization && <BenchmarkChart visualization={project.visualization} />}

          {/* Features & Contribution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5">
              <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Key Features
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5 flex flex-col justify-between gap-4">
              <div>
                <h4 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  My Contribution
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.contribution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Links Footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Repository: Academic / Private build
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
