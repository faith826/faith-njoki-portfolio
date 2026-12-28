import React from 'react';

interface PageBannerProps {
  pageLabel: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  pageLabel,
  title,
  description,
  action,
}) => {
  return (
    <section className="relative pt-24 md:pt-28 pb-12 lg:pb-14 bg-[#F7F8FA] border-b border-[#E6E8EE] overflow-hidden">
      {/* Subtle ProMan warm amber architectural accent consistent with Home */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-56 h-56 opacity-35 text-[#F5B731]"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H180C146 44 100 82 36 112L0 128V0Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl animate-fade-up">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#525866] mb-3">
              <a href="index.html" className="hover:text-[#5A3EC8] transition-colors">
                Home
              </a>
              <span aria-hidden="true" className="mx-2 text-[#9CA3AF]">/</span>
              <span className="text-[#5A3EC8] font-semibold">{pageLabel}</span>
            </nav>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#12141D] tracking-tight leading-tight">
              {title}
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-[#525866] leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
};
