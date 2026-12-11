import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import DecryptedText from '../reactbits/DecryptedText';
import Magnet from '../reactbits/Magnet';
import { MaskReveal } from '../motion/ScrollReveal';
import { useSmoothScroll } from '../motion/smoothScrollContext';
import { profile } from '../../data/portfolio';

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const { scrollTo } = useSmoothScroll();

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message || status === 'sending') return;

    const botToken = import.meta.env.VITE_BOT_TOKAN_KEY?.trim();
    const chatId = import.meta.env.VITE_CHAT_ID?.trim();

    if (!botToken || !chatId) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    const payloadText = [
      'New Portfolio Inquiry',
      `Name: ${name}`,
      `Email: ${email}`,
      `Message:\n${message}`,
    ].join('\n\n');

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: payloadText,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setFormState({ name: '', email: '', message: '' });
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#09090b] pt-16 pb-10 sm:pt-28 sm:pb-12 lg:pt-32"
    >
      <div className="bg-crimson-vignette pointer-events-none absolute inset-0 rotate-180 opacity-75" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial CTA */}
          <div className="lg:col-span-6">
            <DecryptedText
              text="06 · Let's Build Something Solid"
              className="text-sm font-semibold tracking-wide text-red-400"
            />
            <h2 className="mt-4 text-4xl leading-[1.06] font-extrabold tracking-tight text-[#f4f1ea] sm:text-6xl">
              <SplitText text="Got a role or product to ship?" tag="span" splitType="words" />
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
              I&apos;m based in Pune and open to Software Developer / Frontend Engineer roles
              where React.js, Next.js, and Java Spring Boot meet real user impact.
            </p>

            {/* Direct contact cards */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111114]/90 px-5 py-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-base font-medium text-[#f4f1ea] hover:text-red-400"
                >
                  <Mail className="h-4 w-4 text-red-500" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-red-500/40"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-red-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111114]/90 px-5 py-4">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-base font-medium text-[#f4f1ea] hover:text-red-400"
                >
                  <Phone className="h-4 w-4 text-red-500" />
                  <span>{profile.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-red-500/40"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-red-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2">
                <Magnet padding={30} magnetStrength={4}>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-600/15 px-6 py-3 text-sm font-semibold text-red-300 transition-colors hover:bg-red-600 hover:text-white"
                  >
                    LinkedIn / {profile.linkedinHandle}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnet>
              </div>
            </div>
          </div>

          {/* Right quick message composer */}
          <div className="lg:col-span-6">
            <MaskReveal>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/10 bg-[#111114]/90 p-5 sm:p-8"
              >
                <p className="text-sm font-semibold text-red-400">Direct Message</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#f4f1ea]">
                  Send a quick note
                </h3>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Recruiter / Founder / Engineer"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-[#f4f1ea] placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-[#f4f1ea] placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about the team, project, or role..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-[#f4f1ea] placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </motion.button>

                  {status === 'sent' && (
                    <p className="text-sm font-medium text-emerald-400">
                      Message sent! Thank you for reaching out.
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="text-sm font-medium text-red-400">
                      Unable to send message right now. Please email {profile.email} directly.
                    </p>
                  )}
                </div>
              </form>
            </MaskReveal>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-400">
          <p>
            © {new Date().getFullYear()} {profile.name} · Built with React, React Bits &amp;
            Motion
          </p>
          <button
            type="button"
            onClick={() => scrollTo('#hero')}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-300 transition-colors hover:text-red-400"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 text-red-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
