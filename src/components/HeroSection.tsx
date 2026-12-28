import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import {
  buildWhatsAppUrl,
  EditableProfileMeta,
  TYPED_TITLES,
} from '../data/portfolioData';

interface HeroSectionProps {
  profileMeta: EditableProfileMeta;
  onOpenCv: () => void;
  onUpdatePortrait?: (dataUrl: string | null) => void;
}

const STATS = [
  { value: '7', label: 'Digital Platforms' },
  { value: '7', label: 'Featured Projects' },
  { value: '3', label: 'Core Disciplines' },
  { value: 'Nairobi', label: 'Based In' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profileMeta,
  onOpenCv,
}) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charCount, setCharCount] = useState(TYPED_TITLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Preserve ProMan signature typing animation respecting prefers-reduced-motion
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setTitleIndex(0);
      setCharCount(TYPED_TITLES[0].length);
      return;
    }

    const currentTitle = TYPED_TITLES[titleIndex];
    let timeoutId: number;

    if (!isDeleting && charCount < currentTitle.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), 70);
    } else if (!isDeleting && charCount === currentTitle.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), 38);
    } else if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setTitleIndex((idx) => (idx + 1) % TYPED_TITLES.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, isDeleting, titleIndex]);

  const typedOutput = TYPED_TITLES[titleIndex].slice(0, charCount);

  return (
    <section
      id="home"
      className="relative pt-24 md:pt-28 pb-16 lg:pb-20 bg-[#F7F8FA] overflow-hidden border-b border-[#E6E8EE]"
    >
      {/* Preserved ProMan architectural amber corner accent */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 opacity-40 text-[#F5B731]"
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H210C170 52 118 96 42 132L0 150V0Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <path
          d="M0 0H120C96 36 62 66 0 92V0Z"
          fill="currentColor"
          fillOpacity="0.32"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Updated Hero Text Content */}
          <div className="lg:col-span-6 animate-fade-up">
            <p className="text-sm font-medium text-[#5A3EC8] mb-3">
              Available for opportunities <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">•</span> Nairobi, Kenya
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#12141D] leading-[1.08] tracking-tight">
              Faith Njoki.
            </h1>

            <p className="mt-3.5 font-display text-lg sm:text-xl font-semibold text-[#12141D]/85">
              Software Engineer | AI Developer
            </p>

            {/* Preserved typed focus indicator */}
            <div className="mt-4 flex items-center gap-2 text-base sm:text-lg font-medium text-[#525866]">
              <span>Focus:</span>
              <span className="font-display font-bold text-[#5A3EC8]" aria-live="polite">
                {typedOutput}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </div>

            <p className="mt-5 text-base text-[#525866] leading-relaxed max-w-xl">
              I am a Software Engineer passionate about building innovative software solutions,
              AI-powered applications and digital platforms. Through Fradynex Solutions LTD, I
              contribute to developing technology solutions that address real-world challenges for
              businesses, organisations and communities.
            </p>

            {/* Professional focus areas text line */}
            <p className="mt-4 text-xs sm:text-sm font-medium text-[#525866]">
              Software Engineering <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> AI Development{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> Digital Product Development{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> Digital Innovation
            </p>

            {/* Preserved Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="projects.html"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5A3EC8] hover:bg-[#482FB0] rounded-lg transition-colors whitespace-nowrap"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl(profileMeta.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#12141D] bg-white border border-[#D7DAE2] hover:border-[#5A3EC8] hover:text-[#5A3EC8] rounded-lg transition-colors whitespace-nowrap"
              >
                Contact Me
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#5A3EC8] hover:bg-[#5A3EC8]/8 rounded-lg transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download My CV
              </button>
            </div>

            {/* Preserved Social Links */}
            <div className="mt-8 pt-6 border-t border-[#E6E8EE] flex flex-wrap items-center gap-6 text-sm text-[#525866]">
              <a
                href={profileMeta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#12141D] hover:text-[#5A3EC8] transition-colors"
                aria-label="Faith Njoki on LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-[#5A3EC8]" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#D1D5DB]">/</span>
              <a
                href={profileMeta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#12141D] hover:text-[#5A3EC8] transition-colors"
                aria-label="Faith Njoki on GitHub"
              >
                <Github className="w-4 h-4 text-[#5A3EC8]" />
                GitHub
              </a>
              <span aria-hidden="true" className="text-[#D1D5DB]">/</span>
              <a
                href="https://fradynex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#525866] hover:text-[#5A3EC8] transition-colors"
              >
                Fradynex Solutions LTD
              </a>
            </div>
          </div>

          {/* Right Column: Developer Code Editor framed in existing ProMan amber/dark-ink visual system */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px]">
              {/* Preserved ProMan warm golden-amber architectural backdrop */}
              <div
                className="absolute -inset-2.5 translate-x-2 translate-y-2 rounded-2xl bg-[#F5B731]/25 border border-[#F5B731]/40"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl overflow-hidden bg-[#12141D] border border-[#262A3B] shadow-sm text-white">
                {/* Editor Top Chrome */}
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-[#171A26]">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  </div>
                  <span className="font-mono text-xs text-white/60">developer.ts</span>
                  <span className="font-mono text-[11px] text-[#F5B731]">TS</span>
                </div>

                {/* Displayed Developer Object Code */}
                <div className="p-5 sm:p-6 overflow-x-auto">
                  <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-white/90">
                    <code>
                      <span className="text-[#A78BFA]">const</span>{' '}
                      <span className="text-white">developer</span>{' '}
                      <span className="text-white/60">=</span>{' '}
                      <span className="text-[#F5B731]">{'{'}</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">name</span>
                      <span className="text-white/60">:</span>{' '}
                      <span className="text-[#F5B731]">&quot;Faith Njoki&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">role</span>
                      <span className="text-white/60">:</span>{' '}
                      <span className="text-[#F5B731]">&quot;Software Engineer&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">specialization</span>
                      <span className="text-white/60">: [</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;Software Engineering&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;AI Development&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;Digital Innovation&quot;</span>
                      {'\n'}
                      {'  '}
                      <span className="text-white/60">],</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">company</span>
                      <span className="text-white/60">:</span>{' '}
                      <span className="text-[#F5B731]">&quot;Fradynex Solutions LTD&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">location</span>
                      <span className="text-white/60">:</span>{' '}
                      <span className="text-[#F5B731]">&quot;Nairobi, Kenya&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">platforms</span>
                      <span className="text-white/60">: [</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;KaaSmart&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;KaziHR&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;Fumbu&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;TunzaHela&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;M360&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;Fradynex&quot;</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      {'    '}
                      <span className="text-[#F5B731]">&quot;Stalwart Graphics&quot;</span>
                      {'\n'}
                      {'  '}
                      <span className="text-white/60">],</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#C4B5FD]">available</span>
                      <span className="text-white/60">:</span>{' '}
                      <span className="text-[#86EFAC]">true</span>
                      <span className="text-white/60">,</span>
                      {'\n'}
                      <span className="text-[#F5B731]">{'}'}</span>
                      <span className="text-white/60">;</span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section preserving existing bottom-of-hero border and spacing */}
        <div className="mt-14 pt-8 border-t border-[#E6E8EE] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx > 0 ? 'lg:border-l lg:border-[#E6E8EE] lg:pl-8' : undefined}
            >
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#5A3EC8] tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#525866]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
