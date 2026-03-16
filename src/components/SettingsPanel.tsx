'use client';

import { X } from 'lucide-react';
import type { PresentationSettings } from '@/types';

interface SettingsPanelProps {
  settings: PresentationSettings;
  onChange: (settings: PresentationSettings) => void;
  onClose: () => void;
}

const fontSizes = ['small', 'medium', 'large', 'xlarge'] as const;
const fontSizeLabels = { small: 'Small', medium: 'Medium', large: 'Large', xlarge: 'Extra Large' };

export default function SettingsPanel({ settings, onChange, onClose }: SettingsPanelProps) {
  function update<K extends keyof PresentationSettings>(key: K, value: PresentationSettings[K]) {
    onChange({ ...settings, [key]: value });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation settings"
      className="absolute top-0 right-0 z-50 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h2>
        <button
          onClick={onClose}
          aria-label="Close settings"
          className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-400"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6">
        {/* Font size */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Font Size</label>
          <div className="grid grid-cols-2 gap-2">
            {fontSizes.map(size => (
              <button
                key={size}
                onClick={() => update('fontSize', size)}
                aria-pressed={settings.fontSize === size}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 ${
                  settings.fontSize === size
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {fontSizeLabels[size]}
              </button>
            ))}
          </div>
        </div>

        {/* Playback speed */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Playback Speed: {settings.playbackSpeed.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={settings.playbackSpeed}
            onChange={e => update('playbackSpeed', parseFloat(e.target.value))}
            aria-label="Playback speed"
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0.5x</span><span>1.0x</span><span>2.0x</span>
          </div>
        </div>

        {/* Dark mode */}
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Dark Mode</label>
          <button
            role="switch"
            aria-checked={settings.darkMode}
            onClick={() => update('darkMode', !settings.darkMode)}
            className={`relative w-12 h-6 rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 ${settings.darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.darkMode ? 'translate-x-6' : ''}`} />
          </button>
        </div>

        {/* Speaker notes */}
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Speaker Notes</label>
          <button
            role="switch"
            aria-checked={settings.showSpeakerNotes}
            onClick={() => update('showSpeakerNotes', !settings.showSpeakerNotes)}
            className={`relative w-12 h-6 rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 ${settings.showSpeakerNotes ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.showSpeakerNotes ? 'translate-x-6' : ''}`} />
          </button>
        </div>

        {/* Auto-advance */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Auto-Advance</label>
            <button
              role="switch"
              aria-checked={settings.autoAdvance}
              onClick={() => update('autoAdvance', !settings.autoAdvance)}
              className={`relative w-12 h-6 rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 ${settings.autoAdvance ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.autoAdvance ? 'translate-x-6' : ''}`} />
            </button>
          </div>
          {settings.autoAdvance && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Slides will advance automatically when narration ends.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
