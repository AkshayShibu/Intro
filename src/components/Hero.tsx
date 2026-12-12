import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { HeroVisual } from './HeroVisual';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* Subtle restrained atmospheric radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-tr from-blue-600/15 via-violet-600/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 mb-6">
              <MapPin className="h-3.5 w-3.5 text-blue-500" />
              <span>{profile.location}</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
                MCA &amp; Part-Time Developer @ RLabZ
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {profile.hero.heading}
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-display font-medium bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
              {profile.hero.subheading}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {profile.hero.description}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={profile.resumePdfPath}
                download="Akshay_Shibu_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-blue-500/60 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Download className="h-4 w-4 text-blue-500" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-200/50 dark:hover:bg-slate-800/60 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span className="font-mono text-xs">github.com/{profile.githubHandle}</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span className="font-mono text-xs">linkedin.com/in/{profile.linkedinHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Technical interactive illustration */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
