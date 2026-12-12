import { motion } from 'framer-motion';
import { Award, Code, GraduationCap, Users } from 'lucide-react';
import { achievements, type AchievementItem } from '../data/achievements';
import { SectionHeading } from './SectionHeading';

const categoryIconMap: Record<AchievementItem['category'], typeof Award> = {
  Leadership: Users,
  Hackathon: Code,
  Academic: GraduationCap,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Activities"
          title="Academic milestones, leadership, and hackathons."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((item, idx) => {
            const Icon = categoryIconMap[item.category];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6 flex items-start gap-4"
              >
                <div className="h-10 w-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="h-4 w-4 text-violet-500" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                      {item.periodOrScore}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
