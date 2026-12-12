import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Layers, Wrench } from 'lucide-react';
import { skillCategories, type SkillCategory } from '../data/skills';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, frameworks, and engineering foundations."
          description="Categorised tools and concepts applied across coursework, backend systems, and ML prototypes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-9 w-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                  {category.subtitle}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1.5 rounded-lg bg-slate-100/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
