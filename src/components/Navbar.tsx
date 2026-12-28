import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../data/portfolioData';

interface NavbarProps {
  currentPage: PageId;
}

export const SITE_NAV_LINKS: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'about', label: 'About', href: 'about.html' },
  { id: 'expertise', label: 'Expertise', href: 'expertise.html' },
  { id: 'projects', label: 'Projects', href: 'projects.html' },
  { id: 'experience', label: 'Experience', href: 'experience.html' },
  { id: 'contact', label: 'Contact', href: 'contact.html' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E6E8EE] transition-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark always linking back to Home */}
        <a
          href="index.html"
          className="font-display text-xl font-extrabold tracking-tight text-[#12141D] hover:text-[#5A3EC8] transition-colors whitespace-nowrap shrink-0"
        >
          Faith Njoki
        </a>

        {/* Zone 2: Click-based multi-page HTML navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {SITE_NAV_LINKS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#5A3EC8] font-semibold'
                    : 'text-[#525866] hover:text-[#12141D]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#5A3EC8] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="contact.html"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#5A3EC8] hover:bg-[#482FB0] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s Connect
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E8EE] text-[#12141D] hover:bg-[#F7F8FA] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E6E8EE] px-4 py-4 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {SITE_NAV_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#5A3EC8]/10 text-[#5A3EC8] font-semibold'
                      : 'text-[#12141D] hover:bg-[#F7F8FA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E6E8EE]">
              <a
                href="contact.html"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#5A3EC8] hover:bg-[#482FB0] rounded-lg transition-colors"
              >
                Let&apos;s Connect
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
