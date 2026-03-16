'use client';

import { QRCodeSVG } from 'qrcode.react';
import type { Slide, PresentationSettings } from '@/types';

interface SlideProps {
  slide: Slide;
  settings: PresentationSettings;
}

const fontSizeMap = {
  small:  { heading: 'text-2xl',  bullet: 'text-lg',   callout: 'text-xl',  title: 'text-4xl', subtitle: 'text-xl' },
  medium: { heading: 'text-3xl',  bullet: 'text-xl',   callout: 'text-2xl', title: 'text-5xl', subtitle: 'text-2xl' },
  large:  { heading: 'text-4xl',  bullet: 'text-2xl',  callout: 'text-3xl', title: 'text-6xl', subtitle: 'text-3xl' },
  xlarge: { heading: 'text-5xl',  bullet: 'text-3xl',  callout: 'text-4xl', title: 'text-7xl', subtitle: 'text-4xl' },
};

export default function SlideComponent({ slide, settings }: SlideProps) {
  const sizes = fontSizeMap[settings.fontSize];

  if (slide.type === 'video' && slide.videoId) {
    return (
      <div className="flex flex-col h-full px-10 py-8">
        {slide.heading && (
          <div className="mb-4">
            <h2 className={`${sizes.heading} font-bold text-gray-900 dark:text-white`}>
              {slide.heading}
            </h2>
            <div className="mt-2 h-1 w-16 bg-blue-600 rounded-full" />
          </div>
        )}
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            src={`https://www.youtube.com/embed/${slide.videoId}?autoplay=1&mute=1&rel=0`}
            title={slide.heading || 'Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full rounded-xl"
          />
        </div>
      </div>
    );
  }

  if (slide.type === 'title') {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full px-12 py-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl">
        <h1 className={`${sizes.title} font-bold text-white leading-tight mb-6 max-w-4xl`}>
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className={`${sizes.subtitle} text-blue-100 font-medium mb-4`}>
            {slide.subtitle}
          </p>
        )}
        {slide.date && (
          <p className="text-base text-blue-200 mt-4">{slide.date}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full px-10 py-8 gap-8">
      {/* Main content */}
      <div className="flex flex-col flex-1">
        {slide.heading && (
          <div className="mb-6">
            <h2 className={`${sizes.heading} font-bold text-gray-900 dark:text-white`}>
              {slide.heading}
            </h2>
            <div className="mt-2 h-1 w-16 bg-blue-600 rounded-full" />
          </div>
        )}

        {slide.bullets && slide.bullets.length > 0 && (
          <ul className="flex-1 space-y-3 mb-6">
            {slide.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                <span className={`${sizes.bullet} text-gray-700 dark:text-gray-200 leading-snug`}>
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        )}

        {slide.callout && (
          <blockquote className="border-l-4 border-blue-600 bg-blue-50 dark:bg-blue-900/30 rounded-r-xl px-5 py-4 mt-auto">
            <p className={`${sizes.callout} font-semibold text-blue-800 dark:text-blue-200 italic leading-snug`}>
              {slide.callout}
            </p>
          </blockquote>
        )}
      </div>

      {/* QR code */}
      {slide.qrUrl && (
        <div className="flex flex-col items-center justify-center gap-3 flex-shrink-0">
          <QRCodeSVG
            value={slide.qrUrl}
            size={180}
            bgColor="#ffffff"
            fgColor="#1d4ed8"
            level="M"
          />
          <p className="text-sm text-gray-500 text-center">Scan to download</p>
        </div>
      )}
    </div>
  );
}
