import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="max-w-2xl mb-12"
    >
      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-500 dark:text-blue-400 mb-3">
        <span className="h-px w-6 bg-blue-500/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
