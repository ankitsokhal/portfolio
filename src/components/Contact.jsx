import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  Globe,
  Share2,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CONTACT_INFO } from '../data/portfolioData';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');
  const shareTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    };
  }, []);

  const showShareStatus = (text) => {
    setShareFeedback(text);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareFeedback(''), 2500);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'Ankit — MBA Portfolio',
      text: "Check out Ankit's portfolio — Business Strategy, Finance, Analytics & Entrepreneurship.",
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showShareStatus('Shared!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showShareStatus('Link copied!');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showShareStatus('Link copied!');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormState({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={CONTACT_INFO.heading}
          subtitle="Open to meaningful conversations around business strategy, analytics, internships, collaborative ventures, and entrepreneurial ideas."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Email Card */}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group glass-card block rounded-3xl p-6 transition-colors hover:border-blue-400/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-blue-400/40">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                      Email
                    </p>
                    <p className="mt-1 break-all text-sm font-medium text-white transition-colors group-hover:text-blue-300">
                      {CONTACT_INFO.email}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Click to send an email directly.
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300" />
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-card block rounded-3xl p-6 transition-colors hover:border-violet-400/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-violet-500/10 text-violet-400 transition-colors group-hover:border-violet-400/40">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                      LinkedIn
                    </p>
                    <p className="mt-1 break-all text-sm font-medium text-white transition-colors group-hover:text-violet-300">
                      {CONTACT_INFO.linkedinDisplay}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Connect with me on LinkedIn.
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
              </div>
            </a>

            {/* Location & Social Channels */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                    Social Channels
                  </p>
                  {shareFeedback && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="inline-flex items-center gap-1 rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-medium text-blue-300"
                    >
                      <Check className="h-3 w-3" />
                      {shareFeedback}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open LinkedIn Profile"
                    aria-label="Open LinkedIn Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    title={`Email ${CONTACT_INFO.email}`}
                    aria-label={`Email ${CONTACT_INFO.email}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Mail className="h-4 w-4" />
                  </a>

                  <a
                    href="#home"
                    title="Portfolio Home"
                    aria-label="Go to Portfolio Home"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Globe className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleShare}
                    title="Share Portfolio"
                    aria-label="Share Portfolio"
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      shareFeedback
                        ? 'border-blue-400/50 bg-blue-500/20 text-blue-300'
                        : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white'
                    }`}
                  >
                    {shareFeedback ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Share2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/15 text-blue-400 shadow-glow">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Message Ready
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                  Thank you, <span className="text-white">{formState.name}</span>. Your message
                  preview has been captured in this UI. Connect a form handler (such as Formspree
                  or an API route) to deliver submissions to your inbox.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 rounded-full border border-white/15 bg-white/[0.06] px-6 py-2.5 text-xs font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/[0.12]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Opportunity, collaboration, or project idea"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Share a bit about what you'd like to discuss..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/60"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Frontend contact form ready for backend or email service integration.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_-5px_rgba(59,130,246,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
