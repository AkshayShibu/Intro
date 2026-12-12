import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'sent' | 'error'; text?: string }>({
    type: 'idle',
  });

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const hasEndpoint = Boolean(profile.contactFormEndpoint.trim());

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;

    if (hasEndpoint) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            message,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus({ type: 'sent', text: 'Message sent successfully.' });
        setSenderName('');
        setSenderEmail('');
        setMessage('');
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not submit via the configured endpoint. Please email directly.',
        });
      }
      return;
    }

    // Open user's mail client with prefilled subject & body when no backend endpoint is configured
    const subject = encodeURIComponent(`Portfolio inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'sent',
      text: 'Opened your default email client with a prefilled draft.',
    });
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch."
          description="Open to software development roles, internships, and technical collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-blue-500" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Email</div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-500 hover:border-blue-500/40 transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4 text-violet-500" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Phone</div>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 truncate block"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-500 hover:border-blue-500/40 transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="surface-card rounded-2xl p-5 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                <MapPin className="h-4 w-4 text-cyan-500" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Location</div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {profile.location}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="surface-card surface-card-hover rounded-2xl p-4 flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                <GitHubIcon className="h-4 w-4 text-blue-500 shrink-0" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="surface-card surface-card-hover rounded-2xl p-4 flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-500 shrink-0" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Email Draft Composer / Configurable Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {hasEndpoint ? 'Send a Message' : 'Compose an Email'}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {hasEndpoint
                ? 'Send a direct message using the configured submission endpoint.'
                : 'Fill in your message below to open a prefilled email draft in your mail application.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Thomas"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a role, project, or collaboration..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Send className="h-4 w-4" />
                  <span>{hasEndpoint ? 'Send Message' : 'Open Email Draft'}</span>
                </button>

                {status.text && (
                  <span
                    className={`text-xs font-medium ${
                      status.type === 'error'
                        ? 'text-red-500'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {status.text}
                  </span>
                )}
              </div>
            </form>

            {!hasEndpoint && (
              <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-500" />
                <span>
                  Static portfolio mode: submissions open your email client targeting{' '}
                  <code className="text-slate-700 dark:text-slate-300">{profile.email}</code>. To
                  enable direct HTTP form delivery (e.g., Formspree), set{' '}
                  <code className="text-slate-700 dark:text-slate-300">contactFormEndpoint</code> in{' '}
                  <code className="text-slate-700 dark:text-slate-300">src/data/profile.ts</code>.
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
