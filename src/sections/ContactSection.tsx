import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, FileText, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { MaskReveal } from '../components/common/MaskReveal';
import { CONTACT_CONTENT, SITE_META, SOCIAL_LINKS } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const fallbackCopyText = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copiedViaExec = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copiedViaExec;
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_META.email);
        markCopied();
        return;
      }
    } catch {
      // Fallback to execCommand copy below if Clipboard API is restricted.
    }

    try {
      if (fallbackCopyText(SITE_META.email)) {
        markCopied();
      }
    } catch {
      // Ignore if browser completely disallows clipboard writes.
    }
  };

  const primarySocials = SOCIAL_LINKS.filter((s) => s.prominence === 'primary');
  const technicalSocials = SOCIAL_LINKS.filter((s) => s.prominence === 'technical');
  const discreetSocials = SOCIAL_LINKS.filter((s) => s.prominence === 'discreet');

  const getIcon = (label: string) => {
    switch (label) {
      case 'GitHub':
        return <Github className="h-4 w-4" />;
      case 'LinkedIn':
        return <Linkedin className="h-4 w-4" />;
      case 'LeetCode':
        return <Code2 className="h-4 w-4" />;
      default:
        return <Instagram className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#242424] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A]">
          <span className="text-[#FFFE00]">06</span> / CONTACT
        </p>

        <h2
          id="contact-heading"
          className="mt-5 max-w-5xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#F2F2ED] sm:text-6xl lg:text-7xl"
        >
          <MaskReveal as="span">
            <span>{CONTACT_CONTENT.headingLine1}</span>
          </MaskReveal>
          <MaskReveal as="span" delay={0.1}>
            <span className="mt-1 block text-[#FFFE00]">{CONTACT_CONTENT.headingLine2}</span>
          </MaskReveal>
        </h2>

        <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-[#A0A09A] sm:text-base">
          {CONTACT_CONTENT.subtext}
        </p>

        {/* Direct Email Row */}
        <div className="mt-10 flex flex-col items-start gap-6 border-y border-[#242424] py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#707070]">
              DIRECT EMAIL
            </span>
            <a
              href={SITE_META.mailto}
              className="mt-2 flex items-center gap-3 font-display text-lg font-semibold tracking-tight text-[#F2F2ED] transition-colors hover:text-[#FFFE00] sm:text-2xl xl:text-[1.75rem] break-words"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#FFFE00]" />
              <span>{SITE_META.email}</span>
            </a>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={SITE_META.mailto}
              className="group inline-flex items-center gap-2 bg-[#FFFE00] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#000000] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Send Email</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 border border-[#2E2E2E] bg-[#101010] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2ED] transition-colors hover:border-[#FFFE00] hover:text-[#FFFE00]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#FFFE00]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Address'}</span>
            </button>

            <a
              href={SITE_META.resumeRequestMailto}
              className="group inline-flex items-center gap-2 border border-[#2E2E2E] bg-[#101010] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A09A] transition-colors hover:border-[#FFFE00] hover:text-[#FFFE00]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Request Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Prominent GitHub & LinkedIn + Technical LeetCode + Discreet Instagram */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {[...primarySocials, ...technicalSocials].map((social) => {
            const isPrimary = social.prominence === 'primary';
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 border border-[#242424] bg-[#101010] p-5 transition-colors duration-200 hover:bg-[#161616] xl:p-6 lg:col-span-4 ${
                  isPrimary ? 'hover:border-[#FFFE00]' : 'hover:border-[#2E2E2E]'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center border border-[#242424] bg-[#0D0D0D] transition-colors group-hover:text-[#FFFE00] ${
                      isPrimary
                        ? 'text-[#F2F2ED] group-hover:border-[#FFFE00]'
                        : 'text-[#A0A09A]'
                    }`}
                  >
                    {getIcon(social.label)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold uppercase tracking-tight text-[#F2F2ED] group-hover:text-[#FFFE00]">
                      {social.label}
                    </span>
                    <span className="block truncate font-mono text-xs text-[#707070]">
                      {social.handle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFE00] ${
                    isPrimary ? 'text-[#A0A09A]' : 'text-[#707070]'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Discreet secondary social row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#707070]">
          <span>BASED IN BENGALURU, INDIA</span>
          <div className="flex items-center gap-4">
            {discreetSocials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F2F2ED]"
              >
                {getIcon(social.label)}
                <span>{social.label}</span>
                <span className="text-[#A0A09A]">({social.handle})</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
