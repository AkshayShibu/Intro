import { motion } from 'framer-motion';
import { Languages, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { EducationTimeline } from './EducationTimeline';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Building practical software by understanding how systems work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Portrait + Quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="surface-card rounded-2xl p-3">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-900">
                <img
                  src={profile.portraitPath}
                  alt="Akshay Shibu"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {profile.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-blue-500" />
                    <span>{profile.location}</span>
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  MCA &apos;27
                </span>
              </div>
            </div>

            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                <Languages className="h-3.5 w-3.5 text-violet-500" />
                <span>Languages</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.about.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-slate-400 dark:text-slate-500">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Narrative + Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
              <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {profile.about.intro}
              </p>
              {profile.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <EducationTimeline />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
