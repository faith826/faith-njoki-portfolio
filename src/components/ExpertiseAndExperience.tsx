import React from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  PenTool,
} from 'lucide-react';
import { CORE_EXPERTISE, TimelineEntry } from '../data/portfolioData';

const ICON_MAP = {
  code: Code2,
  cpu: Cpu,
  globe: Globe,
  database: Database,
  layers: Layers,
  pen: PenTool,
};

export const ExpertiseSection: React.FC = () => {
  return (
    <section
      id="expertise"
      className="py-16 lg:py-20 bg-white border-b border-[#E6E8EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_EXPERTISE.map((area, index) => {
            const IconComponent = ICON_MAP[area.icon];
            return (
              <article
                key={area.id}
                className="bg-[#F7F8FA] rounded-xl border border-[#E6E8EE] p-7 sm:p-8 flex flex-col sm:flex-row gap-6 hover:border-[#5A3EC8]/45 hover:bg-white transition-colors"
              >
                {/* ProMan's signature warm golden-amber icon backdrop */}
                <div className="w-16 h-16 rounded-2xl bg-[#FEF4D9] border border-[#F5B731]/35 flex items-center justify-center shrink-0 text-[#12141D]">
                  <IconComponent className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5A3EC8] mb-1">
                    <span className="font-mono tabular-nums">0{index + 1}</span>
                    <span aria-hidden="true" className="text-[#9CA3AF]">·</span>
                    <span>{area.subtitle}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#12141D]">
                    {area.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#525866] leading-relaxed">
                    {area.description}
                  </p>
                  <p className="mt-4 pt-3.5 border-t border-[#E6E8EE] text-xs text-[#525866] leading-relaxed">
                    {area.focusAreas.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA linking Expertise to live Projects and Contact */}
        <div className="mt-12 p-7 sm:p-8 rounded-2xl bg-[#F7F8FA] border border-[#E6E8EE] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl font-bold text-[#12141D]">
              See These Capabilities Applied Across Live Platforms
            </h3>
            <p className="mt-1.5 text-sm text-[#525866] leading-relaxed">
              Explore how software engineering, AI development, database systems, and visual craft
              come together across seven featured platforms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="projects.html"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="contact.html"
              className="inline-flex items-center px-5 py-3 rounded-lg bg-white border border-[#D7DAE2] hover:border-[#5A3EC8] text-sm font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ExperienceSectionProps {
  timelineItems: TimelineEntry[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  timelineItems,
}) => {
  return (
    <section
      id="experience"
      className="py-16 lg:py-20 bg-white"
      aria-labelledby="work-experience-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-[#E6E8EE]">
          <h2
            id="work-experience-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#12141D] tracking-tight"
          >
            // Work Experience
          </h2>
        </div>

        {/* Vertical Career Timeline */}
        <div className="relative pl-7 sm:pl-9">
          {/* Thin vertical connecting line */}
          <div
            className="absolute left-[5px] sm:left-[7px] top-2.5 bottom-2.5 w-px bg-[#E6E8EE]"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {timelineItems.map((entry) => (
              <li key={entry.id} className="relative animate-fade-up">
                {/* Small circular timeline marker */}
                <span
                  className="absolute -left-7 sm:-left-9 top-2 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#5A3EC8] ring-4 ring-white border border-[#5A3EC8]"
                  aria-hidden="true"
                />

                <div>
                  {/* Header Row: Bold Job Title + Accent Organisation on Left, Dates aligned Far Right */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#12141D] tracking-tight">
                        {entry.role}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-semibold text-[#5A3EC8]">
                        {entry.organization}
                      </p>
                    </div>

                    <div className="shrink-0 sm:pt-1">
                      <span className="font-mono text-xs sm:text-sm font-medium text-[#525866] tabular-nums whitespace-nowrap">
                        {entry.period}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities Bullet List */}
                  <ul className="mt-4 space-y-2 list-disc pl-5 text-sm sm:text-[15px] text-[#525866] leading-relaxed marker:text-[#5A3EC8]">
                    {entry.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
