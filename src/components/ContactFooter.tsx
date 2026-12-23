import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio';

export function ContactFooter({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY.contact;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0.01, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#222A3C]/20 bg-gradient-to-br from-[#101826] via-[#1B2537] to-[#2E3745] p-8 text-white shadow-2xl shadow-[#101826]/20 sm:p-12 dark:border-[#354E6E]/45 dark:from-[#0E1624] dark:via-[#161F2E] dark:to-[#101826]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 md:hidden"
            style={{
              background:
                'radial-gradient(circle at 92% 8%, rgba(123, 151, 184, 0.24) 0%, transparent 45%), radial-gradient(circle at 8% 92%, rgba(134, 137, 142, 0.18) 0%, transparent 45%)',
            }}
          />
          <div className="pointer-events-none absolute -right-24 -top-24 hidden h-72 w-72 rounded-full bg-[#7B97B8]/20 blur-3xl md:block" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 hidden h-72 w-72 rounded-full bg-[#86898E]/15 blur-3xl md:block" />

          <div className="relative max-w-2xl">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B7BBC4]">
                {copy.eyebrow[lang]}
              </span>
              <h2 className="mt-3 text-center font-display text-3xl font-bold tracking-tight text-white sm:text-left sm:text-5xl">
                {copy.title[lang]}
              </h2>
              <p className="mt-4 text-justify text-sm leading-relaxed text-[#CBD2DC] sm:text-left sm:text-base">
                {copy.subtitle[lang]}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#F2F4F7] px-4 py-3 text-sm font-semibold text-[#101826] transition hover:bg-white active:scale-[0.98] sm:min-h-0 sm:px-5"
                >
                  <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'} text-xs`} />
                  <span>{copied ? copy.copied[lang] : copy.copyEmail[lang]}</span>
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#7B8288]/50 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/15 sm:min-h-0 sm:px-5"
                >
                  <i className="fa-brands fa-linkedin-in text-[#B7BBC4]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#7B8288]/50 bg-white/10 px-5 py-3 font-mono text-xs font-semibold text-[#F2F4F7] transition hover:border-white/70 sm:min-h-0"
                >
                  <i className="fa-solid fa-phone text-[#B7BBC4]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 px-2 font-mono text-[11px] text-[#7B8288]">
          <span>© 2026 {PROFILE.name}</span>
          <span>{copy.footerNote[lang]}</span>
        </div>
      </div>
    </footer>
  );
}
