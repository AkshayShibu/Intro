import { motion } from 'framer-motion';
import { BadgeCheck, Calendar, ExternalLink, FilePlus2 } from 'lucide-react';
import { certifications } from '../data/certifications';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified coursework & credentials."
          description="Structured gallery ready to host certificate images or PDF files as additional credentials are completed."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {cert.imageUrl && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950">
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="w-full h-40 object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="h-9 w-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <BadgeCheck className="h-4 w-4 text-blue-500" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    <Calendar className="h-3 w-3 text-blue-500" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between">
                {cert.pdfUrl || cert.imageUrl ? (
                  <a
                    href={cert.pdfUrl ?? cert.imageUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Certificate file slot ready
                  </span>
                )}
              </div>
            </motion.article>
          ))}

          {/* Extensible gallery placeholder card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-6 flex flex-col items-start justify-center text-left bg-slate-50/40 dark:bg-slate-900/20"
          >
            <FilePlus2 className="h-5 w-5 text-slate-400 mb-3" />
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Extensible Certificate Gallery
            </h3>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Additional certifications and attached PDF/image files can be added directly via{' '}
              <code className="px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                src/data/certifications.ts
              </code>
              .
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
