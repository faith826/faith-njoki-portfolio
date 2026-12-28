import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PlatformProject } from '../data/portfolioData';
import { PlatformVisual } from './PlatformVisual';

interface HomeFeaturedPreviewProps {
  projects: PlatformProject[];
}

type HomeFilterCategory = 'all' | 'systems' | 'websites' | 'ai-tech';

const HOME_FILTERS: { id: HomeFilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'Systems' },
  { id: 'websites', label: 'Websites' },
  { id: 'ai-tech', label: 'AI & Technology' },
];

const CATEGORY_MAP: Record<Exclude<HomeFilterCategory, 'all'>, string[]> = {
  systems: ['kaasmart', 'kazihr', 'tunzahela', 'm360'],
  websites: ['fumbu', 'fradynex', 'stalwart-graphics'],
  'ai-tech': ['tunzahela', 'm360', 'fradynex'],
};

export const HomeFeaturedPreview: React.FC<HomeFeaturedPreviewProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<HomeFilterCategory>('all');

  const visibleProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => CATEGORY_MAP[activeCategory].includes(p.id));

  return (
    <>
      {/* Featured Projects Section on Home preserving existing card design and filters */}
      <section className="py-20 bg-white border-b border-[#E6E8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#12141D] tracking-tight">
                // Featured Projects
              </h2>
              <p className="mt-3 text-base text-[#525866] leading-relaxed">
                Explore digital platforms, software solutions and technology-driven initiatives I
                have contributed to developing through Fradynex Solutions LTD and other projects.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 bg-[#F7F8FA] p-1.5 rounded-xl border border-[#E6E8EE] self-start lg:self-auto"
              role="group"
              aria-label="Filter featured projects"
            >
              {HOME_FILTERS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveCategory(filter.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#5A3EC8] text-white'
                        : 'text-[#525866] hover:text-[#12141D] hover:bg-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white rounded-2xl border border-[#E6E8EE] hover:border-[#5A3EC8]/50 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
              >
                <PlatformVisual
                  projectId={project.id}
                  monogram={project.monogram}
                  accentColor={project.accentColor}
                  displayUrl={project.displayUrl}
                  compact
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#525866]">
                    <span className="font-mono font-medium text-[#5A3EC8] tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.category}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#12141D] group-hover:text-[#5A3EC8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#525866]">
                    {project.relationship}
                  </p>
                  <p className="mt-3 text-sm text-[#525866] leading-relaxed flex-1">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E6E8EE] flex items-center justify-between gap-2">
                    <a
                      href={`projects.html?project=${encodeURIComponent(project.id)}`}
                      className="text-xs font-semibold text-[#5A3EC8] hover:underline whitespace-nowrap"
                    >
                      View Project →
                    </a>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#12141D] hover:text-[#5A3EC8] whitespace-nowrap"
                      aria-label={`Visit ${project.title} website`}
                    >
                      {project.displayUrl}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="projects.html"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              View Projects Page
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Preserved Multi-Page Navigation & Collaboration CTA Band */}
      <section className="py-16 lg:py-20 bg-[#12141D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F5B731] mb-2">
              Fradynex Solutions LTD · Nairobi, Kenya
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Ready to Explore My Background or Start a Conversation?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/75 leading-relaxed">
              Read more about my software engineering journey, review my core technical expertise,
              or reach out directly for software and AI collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="about.html"
              className="px-5 py-3 rounded-lg border border-white/25 hover:border-white/50 text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              About Me
            </a>
            <a
              href="expertise.html"
              className="px-5 py-3 rounded-lg border border-white/25 hover:border-white/50 text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              My Expertise
            </a>
            <a
              href="https://wa.me/254768342010"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5A3EC8] hover:bg-[#6D52D8] text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              Contact Me
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
