import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  PenTool,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  CORE_EXPERTISE,
  ExperienceItem,
  TimelineEntry,
} from '../data/portfolioData';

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
  experienceItems?: ExperienceItem[];
  onUpdateExperienceItem?: (updated: ExperienceItem) => void;
  timelineItems: TimelineEntry[];
  onSaveTimelineItem: (entry: TimelineEntry) => void;
  onAddTimelineItem: (entry: TimelineEntry) => void;
  onDeleteTimelineItem: (id: string) => void;
  onResetTimeline: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  timelineItems,
  onSaveTimelineItem,
  onAddTimelineItem,
  onDeleteTimelineItem,
  onResetTimeline,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TimelineEntry | null>(null);
  const [draftBullets, setDraftBullets] = useState('');

  const [adding, setAdding] = useState(false);
  const [newEntry, setNewEntry] = useState({
    role: '',
    organization: '',
    period: '',
    bullets: '',
  });

  const startEdit = (entry: TimelineEntry) => {
    setEditingId(entry.id);
    setDraft({ ...entry });
    setDraftBullets(entry.responsibilities.join('\n'));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
    setDraftBullets('');
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const cleaned = draftBullets
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onSaveTimelineItem({
      ...draft,
      role: draft.role.trim() || draft.role,
      organization: draft.organization.trim() || draft.organization,
      period: draft.period.trim() || 'Add employment dates',
      responsibilities: cleaned.length > 0 ? cleaned : draft.responsibilities,
    });
    cancelEdit();
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.role.trim() || !newEntry.organization.trim()) return;
    const cleaned = newEntry.bullets
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onAddTimelineItem({
      id: `work-custom-${Date.now()}`,
      role: newEntry.role.trim(),
      organization: newEntry.organization.trim(),
      period: newEntry.period.trim() || 'Add employment dates',
      responsibilities:
        cleaned.length > 0 ? cleaned : ['Add key responsibilities for this role.'],
    });
    setNewEntry({ role: '', organization: '', period: '', bullets: '' });
    setAdding(false);
  };

  return (
    <section
      id="experience"
      className="py-16 lg:py-20 bg-white"
      aria-labelledby="work-experience-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#E6E8EE]">
          <div>
            <h2
              id="work-experience-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#12141D] tracking-tight"
            >
              // Work Experience
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAdding((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Experience
            </button>
            <button
              type="button"
              onClick={() => {
                onResetTimeline();
                cancelEdit();
                setAdding(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F7F8FA] border border-[#E6E8EE] hover:border-[#5A3EC8] text-xs font-semibold text-[#525866] hover:text-[#12141D] transition-colors whitespace-nowrap"
              title="Reset work experience to defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Add New Experience Entry Form */}
        {adding && (
          <form
            onSubmit={handleCreate}
            className="mb-10 rounded-2xl bg-[#F7F8FA] border border-[#5A3EC8] p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#12141D]">
                Add Work Experience
              </h3>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="text-[#525866] hover:text-[#12141D]"
                aria-label="Cancel adding work experience"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <input
                type="text"
                required
                value={newEntry.role}
                onChange={(e) => setNewEntry({ ...newEntry, role: e.target.value })}
                placeholder="Position / Job Title *"
                className="px-3.5 py-2.5 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
              />
              <input
                type="text"
                required
                value={newEntry.organization}
                onChange={(e) =>
                  setNewEntry({ ...newEntry, organization: e.target.value })
                }
                placeholder="Organisation *"
                className="px-3.5 py-2.5 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
              />
              <input
                type="text"
                value={newEntry.period}
                onChange={(e) => setNewEntry({ ...newEntry, period: e.target.value })}
                placeholder="Employment Dates (e.g., 2024 – 2025)"
                className="px-3.5 py-2.5 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#12141D] mb-1.5">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={4}
                value={newEntry.bullets}
                onChange={(e) => setNewEntry({ ...newEntry, bullets: e.target.value })}
                placeholder="Enter each responsibility on a new line..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="px-4 py-2 rounded-lg bg-white border border-[#E6E8EE] text-xs font-semibold text-[#525866]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold"
              >
                <Check className="w-3.5 h-3.5" />
                Save Entry
              </button>
            </div>
          </form>
        )}

        {/* Vertical Career Timeline */}
        <div className="relative pl-7 sm:pl-9">
          {/* Thin vertical connecting line */}
          <div
            className="absolute left-[5px] sm:left-[7px] top-2.5 bottom-2.5 w-px bg-[#E6E8EE]"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {timelineItems.map((entry) => {
              const isEditing = editingId === entry.id && draft;
              const isEditablePlaceholderDate =
                entry.period.toLowerCase().includes('add employment dates');

              return (
                <li key={entry.id} className="relative animate-fade-up">
                  {/* Small circular timeline marker */}
                  <span
                    className="absolute -left-7 sm:-left-9 top-2 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#5A3EC8] ring-4 ring-white border border-[#5A3EC8]"
                    aria-hidden="true"
                  />

                  {isEditing ? (
                    <form
                      onSubmit={saveEdit}
                      className="rounded-xl bg-[#F7F8FA] border border-[#5A3EC8] p-5 sm:p-6 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#12141D] mb-1">
                            Position
                          </label>
                          <input
                            type="text"
                            value={draft.role}
                            onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                            className="w-full px-3 py-2 text-sm font-semibold bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#12141D] mb-1">
                            Organisation
                          </label>
                          <input
                            type="text"
                            value={draft.organization}
                            onChange={(e) =>
                              setDraft({ ...draft, organization: e.target.value })
                            }
                            className="w-full px-3 py-2 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#12141D] mb-1">
                            Employment Dates
                          </label>
                          <input
                            type="text"
                            value={draft.period}
                            onChange={(e) => setDraft({ ...draft, period: e.target.value })}
                            placeholder="e.g., 2024 – 2025"
                            className="w-full px-3 py-2 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#12141D] mb-1">
                          Responsibilities (one bullet per line)
                        </label>
                        <textarea
                          rows={5}
                          value={draftBullets}
                          onChange={(e) => setDraftBullets(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-[#D7DAE2] rounded-lg focus:border-[#5A3EC8] focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="px-3.5 py-2 rounded-lg bg-white border border-[#E6E8EE] text-xs font-semibold text-[#525866]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="group">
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

                        <div className="flex items-center gap-2 sm:justify-end shrink-0 sm:pt-1">
                          {isEditablePlaceholderDate ? (
                            <button
                              type="button"
                              onClick={() => startEdit(entry)}
                              className="font-mono text-xs sm:text-sm text-[#5A3EC8] hover:underline tabular-nums whitespace-nowrap"
                              title="Click to enter your employment dates"
                            >
                              {entry.period}
                            </button>
                          ) : (
                            <span className="font-mono text-xs sm:text-sm font-medium text-[#525866] tabular-nums whitespace-nowrap">
                              {entry.period}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => startEdit(entry)}
                            className="p-1.5 rounded-md text-[#525866] hover:text-[#5A3EC8] hover:bg-[#F7F8FA] transition-colors"
                            aria-label={`Edit ${entry.role} at ${entry.organization}`}
                            title="Edit dates or responsibilities"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {timelineItems.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeleteTimelineItem(entry.id)}
                              className="p-1.5 rounded-md text-[#525866] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
                              aria-label={`Remove ${entry.role}`}
                              title="Remove entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Responsibilities Bullet List */}
                      <ul className="mt-4 space-y-2 list-disc pl-5 text-sm sm:text-[15px] text-[#525866] leading-relaxed marker:text-[#5A3EC8]">
                        {entry.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
