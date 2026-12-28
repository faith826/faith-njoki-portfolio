import React, { useState } from 'react';
import { ArrowUpRight, Eye, Pencil } from 'lucide-react';
import { PlatformProject, ProjectFilterGroup } from '../data/portfolioData';
import { PlatformVisual } from './PlatformVisual';

interface ProjectsSectionProps {
  projects: PlatformProject[];
  onOpenProject: (project: PlatformProject, startEditing?: boolean) => void;
}

const FILTER_OPTIONS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Platforms (7)' },
  { id: 'business', label: 'Business & HR' },
  { id: 'ai-innovation', label: 'AI & Finance' },
  { id: 'impact', label: 'Impact & Resources' },
  { id: 'creative', label: 'Creative & Design' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onOpenProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  const companyProject = filteredProjects.find((p) => p.isCompanyCore);
  const regularProjects = filteredProjects.filter((p) => !p.isCompanyCore);

  return (
    <section
      id="projects"
      className="py-14 lg:py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Filter Bar & Project Count */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E6E8EE]">
          <div>
            <p className="text-sm font-medium text-[#525866]">
              Showing{' '}
              <span className="font-semibold text-[#12141D] tabular-nums">
                {filteredProjects.length}
              </span>{' '}
              of <span className="tabular-nums">{projects.length}</span> featured platforms · Click
              any card to view full details or edit descriptions
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 bg-[#F7F8FA] p-1.5 rounded-xl border border-[#E6E8EE] self-start lg:self-auto"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#5A3EC8] text-white'
                      : 'text-[#525866] hover:text-[#12141D] hover:bg-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Showcase Card for Project 06: Fradynex Solutions LTD (when visible in filter) */}
        {companyProject && (
          <article className="mb-8 rounded-2xl overflow-hidden bg-[#12141D] text-white border border-[#242838] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PlatformVisual
                projectId={companyProject.id}
                monogram={companyProject.monogram}
                accentColor={companyProject.accentColor}
                displayUrl={companyProject.displayUrl}
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
                  <span className="font-mono text-[#F5B731] tabular-nums">
                    Project {companyProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{companyProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{companyProject.relationship}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {companyProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {companyProject.shortDescription}
                </p>

                <p className="mt-4 text-xs text-white/65 leading-relaxed">
                  Focus areas: {companyProject.highlights.join(' · ')}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProject(companyProject, false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5A3EC8] hover:bg-[#6D52D8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4" />
                  View Project
                </button>
                <a
                  href={companyProject.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/20 hover:border-white/45 text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Visit {companyProject.displayUrl}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenProject(companyProject, true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-white/70 hover:text-white transition-colors whitespace-nowrap ml-auto"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Details
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Six Platform Cards Grid (Projects 01, 02, 03, 04, 05, 07) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-2xl border border-[#E6E8EE] hover:border-[#5A3EC8]/50 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Visual Preview with subtle ProMan hover affordance */}
              <div className="relative">
                <PlatformVisual
                  projectId={project.id}
                  monogram={project.monogram}
                  accentColor={project.accentColor}
                  displayUrl={project.displayUrl}
                  compact
                />
              </div>

              {/* Card Content */}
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

                {/* Confirmed technologies or key areas as clean unboxed text (zero pills) */}
                <div className="mt-4 pt-3.5 border-t border-[#E6E8EE] text-xs text-[#525866]">
                  {project.confirmedTechnologies.length > 0 ? (
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#12141D]">Confirmed:</span>{' '}
                      {project.confirmedTechnologies.join(' · ')}
                    </p>
                  ) : (
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#12141D]">Key Areas:</span>{' '}
                      {project.highlights.slice(0, 3).join(' · ')}
                    </p>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 pt-4 border-t border-[#E6E8EE] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project, false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Project
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project, true)}
                      className="p-2 rounded-lg text-[#525866] hover:text-[#5A3EC8] hover:bg-[#F7F8FA] transition-colors"
                      aria-label={`Edit ${project.title} description`}
                      title="Edit description"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E6E8EE] hover:border-[#5A3EC8] text-xs font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap"
                      aria-label={`Visit ${project.title} website`}
                    >
                      Visit
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
