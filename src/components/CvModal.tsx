import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EditableProfileMeta,
  ExperienceItem,
  PlatformProject,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  projects: PlatformProject[];
  experienceItems: ExperienceItem[];
  profileMeta: EditableProfileMeta;
}

export const CvModal: React.FC<CvModalProps> = ({
  open,
  onClose,
  projects,
  experienceItems,
  profileMeta,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadText = () => {
    const lines = [
      'FAITH NJOKI',
      'Software Engineer | AI Developer | Digital Innovator | Graphic Designer',
      `Email: ${profileMeta.email} | Company: https://fradynex.com`,
      '',
      'PROFESSIONAL PROFILE',
      'Software Engineer and Digital Innovator passionate about designing, developing and deploying software solutions that address real-world challenges. Through Fradynex Solutions LTD, involved in developing diverse digital platforms, AI-powered applications, business management systems and technology-driven solutions.',
      '',
      'FEATURED DIGITAL PLATFORMS',
      ...projects.map(
        (p) =>
          `${p.index}. ${p.title} (${p.website}) — ${p.category}\n   ${p.relationship}\n   ${p.shortDescription}`
      ),
      '',
      'PLATFORM EXPERIENCE & INVOLVEMENT',
      ...experienceItems
        .filter((e) => e.tab === 'experience')
        .map((e) => `- ${e.role} (${e.organization}): ${e.summary}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Faith_Njoki_Software_Engineering_Profile.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const experienceOnly = experienceItems.filter((e) => e.tab === 'experience');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#E6E8EE] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-[#E6E8EE] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="cv-modal-title" className="font-display text-lg font-bold text-[#12141D]">
              Curriculum Vitae &amp; Profile Summary
            </h2>
            <p className="text-xs text-[#525866]">
              Print to PDF or download a clean text version of your portfolio summary.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E6E8EE] hover:border-[#5A3EC8] text-xs font-semibold text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download .txt
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-lg border border-[#E6E8EE] flex items-center justify-center text-[#525866] hover:text-[#12141D]"
              aria-label="Close CV preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="cv-printable-area" className="p-6 sm:p-9 overflow-y-auto space-y-6 bg-white">
          <div className="pb-5 border-b border-[#E6E8EE]">
            <h3 className="font-display text-2xl font-extrabold text-[#12141D]">
              Faith Njoki
            </h3>
            <p className="text-sm font-semibold text-[#5A3EC8] mt-1">
              Software Engineer · AI Developer · Digital Innovator · Graphic Designer
            </p>
            <p className="text-xs text-[#525866] mt-2">
              {profileMeta.email} · Fradynex Solutions LTD (fradynex.com)
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold text-[#12141D] tracking-wide mb-2">
              Professional Positioning
            </h4>
            <p className="text-sm text-[#525866] leading-relaxed">
              Software Engineer and Digital Innovator passionate about designing, developing, and
              deploying software solutions that address real-world challenges. Through Fradynex
              Solutions LTD, involved in building digital platforms, AI-powered applications,
              business management systems, and technology-driven solutions complemented by graphic
              design.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold text-[#12141D] tracking-wide mb-3">
              Featured Digital Platforms
            </h4>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-[#12141D]">
                      {p.index}. {p.title}{' '}
                      <span className="font-normal text-[#525866]">— {p.category}</span>
                    </span>
                    <span className="font-mono text-xs text-[#5A3EC8]">{p.displayUrl}</span>
                  </div>
                  <p className="text-xs text-[#525866] mt-0.5 leading-relaxed">
                    {p.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold text-[#12141D] tracking-wide mb-3">
              Platform Experience &amp; Involvement
            </h4>
            <div className="space-y-2.5">
              {experienceOnly.map((item) => (
                <div key={item.id} className="text-sm">
                  <p className="font-semibold text-[#12141D]">
                    {item.role}{' '}
                    <span className="font-normal text-[#525866]">· {item.organization}</span>
                  </p>
                  <p className="text-xs text-[#525866] mt-0.5">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="pt-4 border-t border-[#E6E8EE] text-xs text-[#525866]">
            Note: Academic qualifications and additional certifications can be customized directly
            in the Qualifications tab on the portfolio page prior to printing.
          </p>
        </div>
      </div>
    </div>
  );
};
