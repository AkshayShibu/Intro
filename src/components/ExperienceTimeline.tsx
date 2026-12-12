import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronDown, ChevronUp, FolderGit2, MapPin } from 'lucide-react';
import { experience } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional software development."
          description="Industry contribution separated clearly from personal and academic projects."
        />

        <div className="space-y-8">
          {experience.map((entry, idx) => {
            const isExpanded = expandedId === entry.id;
            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="surface-card rounded-2xl p-6 sm:p-8"
              >
                {/* Top Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Briefcase className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {entry.role}
                        </h3>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20">
                          {entry.type}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {entry.organization}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-500" />
                          {entry.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    {entry.period}
                  </span>
                </div>

                {/* Role Summary & Responsibilities */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      {entry.summary}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                        {entry.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Associated Project Detail Card: Rajagiri Recruits */}
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#070B14]/80 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <FolderGit2 className="h-4 w-4 text-violet-500 shrink-0" />
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Associated Project
                            </div>
                            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                              {entry.associatedProject.name}
                            </h4>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                          aria-expanded={isExpanded}
                          aria-label="Toggle associated project details"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-blue-500/50 transition-colors"
                        >
                          <span>{isExpanded ? 'Hide' : 'Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                          {entry.associatedProject.domain}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {entry.associatedProject.status}
                        </span>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {entry.associatedProject.description}
                          </p>

                          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                            {entry.associatedProject.engineeringFocus.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1 w-1 rounded-full bg-violet-500 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5">
                            {entry.associatedProject.stack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
