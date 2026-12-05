import React from 'react';
import { Lang } from '../i18n';

/** SVG flags (emoji flags don't render on Windows). 3:2 aspect ratio. */
export default function Flag({ lang, size = 32 }: { lang: Lang; size?: number }) {
  const props = { width: size, height: (size * 2) / 3, viewBox: '0 0 60 40', className: 'flag', 'aria-hidden': true };
  switch (lang) {
    case 'uk':
      return (
        <svg {...props}>
          <rect width="60" height="20" fill="#0057B7" />
          <rect y="20" width="60" height="20" fill="#FFD700" />
        </svg>
      );
    case 'pl':
      return (
        <svg {...props}>
          <rect width="60" height="20" fill="#fff" />
          <rect y="20" width="60" height="20" fill="#DC143C" />
        </svg>
      );
    case 'ru':
      return (
        <svg {...props}>
          <rect width="60" height="13.34" fill="#fff" />
          <rect y="13.33" width="60" height="13.34" fill="#0039A6" />
          <rect y="26.66" width="60" height="13.34" fill="#D52B1E" />
        </svg>
      );
    case 'en':
      return (
        <svg {...props}>
          <clipPath id="gb-clip">
            <rect width="60" height="40" />
          </clipPath>
          <g clipPath="url(#gb-clip)">
            <rect width="60" height="40" fill="#012169" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3" />
            <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12" />
            <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
          </g>
        </svg>
      );
  }
}
