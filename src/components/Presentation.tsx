'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { slides } from '@/lib/slides';
import SlideComponent from './Slide';
import Controls from './Controls';
import AudioPlayer from './AudioPlayer';
import ProgressBar from './ProgressBar';

const SETTINGS = {
  fontSize: 'medium' as const,
  playbackSpeed: 1.0,
  darkMode: false,
  showSpeakerNotes: false,
};

export default function Presentation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[currentIndex];
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < slides.length - 1;

  const goNext = useCallback(() => {
    if (currentIndex < slides.length - 1) setCurrentIndex(i => i + 1);
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) setCurrentIndex(i => i - 1);
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  function handleFullscreen() {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="max-w-5xl mx-auto">
          <ProgressBar current={currentIndex + 1} total={slides.length} />
        </div>
      </header>

      {/* Main slide area */}
      <main className="flex-1 flex items-center justify-center px-4 py-8" role="main" aria-live="polite">
        <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl min-h-[480px] flex flex-col overflow-hidden">
          <div className="flex-1">
            <SlideComponent slide={currentSlide} settings={SETTINGS} />
          </div>
        </div>
      </main>

      {/* Footer controls */}
      <footer className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto space-y-4">
          {currentSlide.audioText && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-gray-600">Narration:</span>
              <AudioPlayer
                text={currentSlide.audioText}
                slideId={currentSlide.id}
                playbackSpeed={SETTINGS.playbackSpeed}
                autoPlay={true}
                onEnded={canNext ? goNext : undefined}
              />
            </div>
          )}
          <Controls
            onPrev={goPrev}
            onNext={goNext}
            canPrev={canPrev}
            canNext={canNext}
            onFullscreen={handleFullscreen}
          />
        </div>
      </footer>
    </div>
  );
}
