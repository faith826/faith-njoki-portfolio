import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PageId } from '../data/portfolioData';
import { SITE_NAV_LINKS } from './Navbar';

interface FooterProps {
  currentPage: PageId;
  showBackToTop: boolean;
}

export const Footer: React.FC<FooterProps> = ({ currentPage, showBackToTop }) => {
  return (
    <>
      <footer className="bg-[#3B268C] text-white/90 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 pb-6 border-b border-white/15">
            <a
              href="index.html"
              className="font-display text-lg font-extrabold tracking-tight text-white hover:text-[#F5B731] transition-colors whitespace-nowrap"
            >
              Faith Njoki
            </a>

            <nav
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm"
              aria-label="Footer Navigation"
            >
              {SITE_NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={currentPage === link.id ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap ${
                    currentPage === link.id
                      ? 'text-[#F5B731] font-semibold'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="text-center md:text-left">
              &copy; {new Date().getFullYear()}{' '}
              <a
                href="index.html"
                className="text-[#F5B731] hover:underline font-semibold"
              >
                Faith Njoki
              </a>
              . All Rights Reserved.{' '}
              <span aria-hidden="true" className="mx-1.5 text-white/30">·</span>
              <a
                href="https://fradynex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white transition-colors"
              >
                Fradynex Solutions LTD
              </a>
            </div>

            <div className="text-center md:text-right text-white/65">
              Template foundation designed by{' '}
              <a
                href="https://htmlcodex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5B731] hover:underline"
              >
                HTML Codex
              </a>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-lg bg-[#5A3EC8] hover:bg-[#482FB0] text-white shadow-lg flex items-center justify-center transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
};
