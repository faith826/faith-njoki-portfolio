import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { PlatformProject } from '../data/portfolioData';
import { PlatformVisual } from './PlatformVisual';

interface ProjectDetailModalProps {
  project: PlatformProject | null;
  allProjects: PlatformProject[];
  onClose: () => void;
  onSelectProject: (project: PlatformProject) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#E6E8EE] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Sticky Modal Header */}
        <div className="px-6 py-4 border-b border-[#E6E8EE] flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#525866] truncate">
              <span className="font-mono text-[#5A3EC8] font-medium">
                Project {project.index}
              </span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{project.category}</span>
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#12141D] truncate"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Visit {project.displayUrl}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-lg border border-[#E6E8EE] flex items-center justify-center text-[#525866] hover:text-[#12141D] hover:bg-[#F7F8FA] transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto flex-1">
          <div className="w-full max-h-[380px] overflow-hidden bg-[#F7F8FA]">
            <PlatformVisual
              projectId={project.id}
              monogram={project.monogram}
              accentColor={project.accentColor}
              displayUrl={project.displayUrl}
              compact
            />
          </div>

          <div className="p-6 sm:p-8 space-y-7">
              {/* Relationship & External Link Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E6E8EE] text-sm">
                <div>
                  <span className="text-xs text-[#525866] block">Association</span>
                  <span className="font-semibold text-[#12141D]">{project.relationship}</span>
                </div>
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-medium text-[#5A3EC8] hover:underline"
                >
                  {project.website}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Overview */}
              <div>
                <h3 className="font-display text-base font-bold text-[#12141D] mb-2">
                  Platform Overview
                </h3>
                <p className="text-[15px] text-[#525866] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Purpose & Target Users */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="p-5 rounded-xl bg-[#F7F8FA] border border-[#E6E8EE]">
                  <h4 className="font-display text-sm font-bold text-[#12141D] mb-1.5">
                    Purpose &amp; Value
                  </h4>
                  <p className="text-sm text-[#525866] leading-relaxed">{project.purpose}</p>
                </div>
                <div className="p-5 rounded-xl bg-[#F7F8FA] border border-[#E6E8EE]">
                  <h4 className="font-display text-sm font-bold text-[#12141D] mb-1.5">
                    Target Users
                  </h4>
                  <p className="text-sm text-[#525866] leading-relaxed">
                    {project.targetUsers}
                  </p>
                </div>
              </div>

              {/* Key Areas & Capabilities */}
              <div>
                <h3 className="font-display text-base font-bold text-[#12141D] mb-3">
                  Key Areas &amp; Focus
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#12141D]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#5A3EC8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confirmed Technologies & Technical Notes */}
              <div className="pt-5 border-t border-[#E6E8EE] grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#12141D] mb-1.5">
                    Confirmed Technologies
                  </h4>
                  {project.confirmedTechnologies.length > 0 ? (
                    <p className="text-sm text-[#525866]">
                      {project.confirmedTechnologies.join(' · ')}
                    </p>
                  ) : (
                    <p className="text-sm text-[#525866]">
                      Technical stack details available upon request.
                    </p>
                  )}
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#12141D] mb-1.5">
                    Technical Implementation Notes
                  </h4>
                  <p className="text-sm text-[#525866] leading-relaxed">
                    {project.implementationNotes}
                  </p>
                </div>
              </div>
            </div>
        </div>

        {/* Bottom Prev / Next Platform Navigation */}
        <div className="px-6 py-3.5 border-t border-[#E6E8EE] bg-[#F7F8FA] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#525866] hover:text-[#5A3EC8] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="truncate max-w-[140px] sm:max-w-none">
              {prevProject.index}. {prevProject.title}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#525866] hover:text-[#5A3EC8] transition-colors"
          >
            <span className="truncate max-w-[140px] sm:max-w-none">
              {nextProject.index}. {nextProject.title}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
