import React, { useEffect, useState } from 'react';

interface PlatformVisualProps {
  projectId: string;
  monogram: string;
  accentColor: string;
  displayUrl: string;
  compact?: boolean;
}

export const PLATFORM_IMAGES: Record<string, { src: string; alt: string }> = {
  fradynex: {
    src: '/assets/aistudio/image_704296e8.png',
    alt: 'Fradynex Solutions LTD website preview',
  },
  kazihr: {
    src: '/assets/aistudio/image_ab30ebaf.png',
    alt: 'KaziHR human resource management platform preview',
  },
  fumbu: {
    src: '/assets/aistudio/image_e31c8643.png',
    alt: 'Fumbu grant and project management platform preview',
  },
  kaasmart: {
    src: '/assets/aistudio/image_1cce5336.png',
    alt: 'KaaSmart property management platform preview',
  },
  tunzahela: {
    src: '/assets/aistudio/image_4810ec2b.png',
    alt: 'TunzaHela accounting software preview',
  },
  m360: {
    src: '/assets/aistudio/image_36d30d02.png',
    alt: 'M360 environmental restoration monitoring platform preview',
  },
  'stalwart-graphics': {
    src: '/assets/aistudio/image_071a7eeb.png',
    alt: 'Stalwart Graphics branding and design website preview',
  },
};

export const FradynexLogoPlaceholder: React.FC<{ dark?: boolean; size?: 'sm' | 'md' | 'lg' }> = ({
  dark = false,
  size = 'md',
}) => {
  const dims = size === 'lg' ? 'w-16 h-16' : size === 'sm' ? 'w-10 h-10' : 'w-12 h-12';
  return (
    <div
      className={`${dims} rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
        dark
          ? 'bg-white/10 border-white/20 text-white'
          : 'bg-[#5A3EC8] border-[#5A3EC8] text-white'
      }`}
      aria-label="Fradynex Solutions LTD logo placeholder"
    >
      <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="15" height="15" rx="3" fill="currentColor" fillOpacity="0.95" />
        <rect x="27" y="6" width="15" height="15" rx="3" fill="#F5B731" />
        <rect x="6" y="27" width="15" height="15" rx="3" fill="currentColor" fillOpacity="0.45" />
        <path
          d="M27 34.5H42M34.5 27V42"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const PlatformVisual: React.FC<PlatformVisualProps> = ({
  projectId,
  monogram,
  accentColor,
  displayUrl,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [projectId]);
  const imageMeta = PLATFORM_IMAGES[projectId];

  const containerClass = compact
    ? 'relative aspect-[16/9] w-full overflow-hidden bg-[#F7F8FA] border-b border-[#E6E8EE]'
    : 'relative w-full h-full min-h-[240px] sm:min-h-[280px] overflow-hidden bg-[#12141D] border-b lg:border-b-0 border-[#E6E8EE]';

  if (imageMeta && !imgError) {
    return (
      <div className={containerClass}>
        <img
          src={imageMeta.src}
          alt={imageMeta.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  // Fallback styled visual if an image asset cannot load
  return (
    <div
      className={`relative ${compact ? 'aspect-[16/9]' : 'min-h-[240px] h-full'} w-full overflow-hidden p-6 flex flex-col justify-between select-none border-b border-[#E6E8EE] bg-[#F7F8FA]`}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-display font-bold text-sm tracking-tight"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        >
          {monogram}
        </div>
        <span className="font-mono text-xs text-[#525866]">{displayUrl}</span>
      </div>
      <div>
        <p className="font-display text-lg font-bold text-[#12141D]">{displayUrl}</p>
        <p className="text-xs text-[#525866] mt-0.5">Platform Preview</p>
      </div>
    </div>
  );
};
