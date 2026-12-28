import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PlatformProject } from '../data/portfolioData';
import { FradynexLogoPlaceholder } from './PlatformVisual';

interface FradynexSectionProps {
  projects: PlatformProject[];
}

export const FradynexSection: React.FC<FradynexSectionProps> = ({ projects }) => {
  const associatedPlatforms = projects.filter(
    (p) => p.id !== 'fradynex' && p.id !== 'stalwart-graphics'
  );

  return (
    <section
      aria-labelledby="fradynex-heading"
      className="py-20 lg:py-24 bg-[#12141D] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Fradynex Corporate Identity & Mission */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <FradynexLogoPlaceholder dark size="lg" />
              <div>
                <p className="text-xs font-medium text-[#F5B731] tracking-wide">
                  Technology &amp; Innovation Initiative
                </p>
                <p className="font-display text-xl font-bold text-white tracking-tight">
                  Fradynex Solutions LTD
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  Company Logo Placeholder · Official Corporate Identity
                </p>
              </div>
            </div>

            <h2
              id="fradynex-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-2xl"
            >
              Engineering Ideas. Building Digital Solutions.
            </h2>

            <p className="mt-5 text-base text-white/80 leading-relaxed max-w-2xl">
              Through Fradynex Solutions LTD, I contribute to transforming ideas into functional
              digital products, intelligent applications and technology-driven solutions. Our work
              focuses on software engineering, AI innovation and developing platforms that solve
              practical challenges.
            </p>

            <p className="mt-4 text-sm text-white/65 leading-relaxed max-w-2xl">
              Fradynex Solutions LTD is a dedicated technology company focused on Artificial
              Intelligence, software development, website development, and building practical
              digital platforms. While this website represents my personal software engineering
              portfolio, the featured platforms alongside reflect collaborative work developed
              through, contributed to, or associated with Fradynex.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://fradynex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#6D52D8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Visit fradynex.com
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="projects.html"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 hover:border-white/40 text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                View All 7 Platforms
              </a>
            </div>
          </div>

          {/* Right Column: Featured Platforms Associated with Fradynex linking directly to projects.html */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h3 className="font-display text-base font-bold text-white">
                  Featured Platforms via Fradynex
                </h3>
                <span className="font-mono text-xs text-white/55 tabular-nums">
                  {associatedPlatforms.length} Platforms
                </span>
              </div>

              <ul className="divide-y divide-white/10 mt-2">
                {associatedPlatforms.map((platform) => (
                  <li key={platform.id} className="py-3.5 first:pt-3 last:pb-1">
                    <a
                      href={`projects.html?project=${encodeURIComponent(platform.id)}`}
                      className="w-full text-left group flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs text-[#F5B731] tabular-nums">
                            {platform.index}
                          </span>
                          <span className="font-display text-sm font-bold text-white group-hover:text-[#F5B731] transition-colors">
                            {platform.title}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-white/65 truncate">
                          {platform.category}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors shrink-0 mt-0.5">
                        Details →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10 text-xs text-white/60 leading-relaxed">
                Clear distinction: Personal software engineering portfolio by Faith Njoki; corporate
                platform ecosystem under Fradynex Solutions LTD.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
