'use client';

import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

interface ControlsProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  onFullscreen: () => void;
}

export default function Controls({ onPrev, onNext, canPrev, canNext, onFullscreen }: ControlsProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <button
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous slide"
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-blue-400 text-gray-800 dark:text-gray-200 font-semibold text-lg transition-colors disabled:opacity-30 min-w-[120px] justify-center"
      >
        <ChevronLeft className="w-5 h-5" />
        Previous
      </button>

      <button
        onClick={onFullscreen}
        aria-label="Toggle fullscreen"
        className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-blue-400 text-gray-700 dark:text-gray-300 transition-colors"
      >
        <Maximize className="w-5 h-5" />
      </button>

      <button
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next slide"
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-400 text-white font-semibold text-lg transition-colors disabled:opacity-30 min-w-[120px] justify-center"
      >
        Next
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
