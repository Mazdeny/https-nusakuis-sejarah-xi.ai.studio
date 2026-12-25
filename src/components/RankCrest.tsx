import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { RankTier } from '../types';

interface RankCrestProps {
  rank: RankTier;
  size?: 'sm' | 'md' | 'lg';
}

export function RankCrest({ rank, size = 'md' }: RankCrestProps) {
  const dim = size === 'sm' ? 36 : size === 'lg' ? 68 : 48;
  const ringCount = Math.min(rank.level, 6);

  return (
    <div
      style={{ width: dim, height: dim, backgroundColor: rank.softBgHex }}
      className="rounded-xl flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <svg
        width={Math.round(dim * 0.72)}
        height={Math.round(dim * 0.72)}
        viewBox="0 0 40 40"
        fill="none"
      >
        <path
          d="M20 4L33 10V20C33 28 27.3 33.7 20 36C12.7 33.7 7 28 7 20V10L20 4Z"
          stroke={rank.accentHex}
          strokeWidth="2.2"
          fill="#FFFFFF"
        />
        {ringCount >= 4 && (
          <path
            d="M20 8L29.5 12.4V19.6C29.5 25.4 25.4 29.7 20 31.6C14.6 29.7 10.5 25.4 10.5 19.6V12.4L20 8Z"
            stroke={rank.accentHex}
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
        )}
        <text
          x="20"
          y="24.5"
          textAnchor="middle"
          fill={rank.accentHex}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="13"
          fontWeight="600"
        >
          {['I', 'II', 'III', 'IV', 'V', 'VI'][rank.level - 1] ?? rank.level}
        </text>
      </svg>
    </div>
  );
}

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  cropFrame?: boolean;
  fallbackTitle: string;
}

export function ArchivalImage({
  src,
  alt,
  className = '',
  cropFrame = false,
  fallbackTitle,
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#13314A] to-[#234A69] text-white p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 mb-2 opacity-80" />
        <span className="font-display text-base font-medium leading-snug">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${cropFrame ? 'scale-[1.16]' : ''}`}
    />
  );
}
