import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/education';

export function EducationTimeline() {
  return (
    <div className="mt-10">
      <div className="flex items-center gap-2.5 mb-6">
        <GraduationCap className="h-5 w-5 text-blue-500" />
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Education Timeline
        </h3>
      </div>

      <div className="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-6">
        {education.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="relative surface-card rounded-xl p-5 surface-card-hover"
          >
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-white dark:border-[#070B14] ${
                item.status === 'Current' ? 'bg-blue-500 ring-4 ring-blue-500/20' : 'bg-slate-400 dark:bg-slate-600'
              }`}
            />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {item.degree}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  {item.institution}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                  {item.period}
                </span>
                {item.score && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    {item.score}
                  </span>
                )}
              </div>
            </div>

            {item.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}
