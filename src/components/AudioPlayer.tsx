'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Square, Volume2, Loader2 } from 'lucide-react';
import { generateSpeech } from '@/lib/elevenlabs';

interface AudioPlayerProps {
  text: string;
  slideId: number;
  playbackSpeed: number;
  autoPlay?: boolean;
  onEnded?: () => void;
}

export default function AudioPlayer({ text, slideId, playbackSpeed, autoPlay = false, onEnded }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const prevSlideIdRef = useRef<number>(slideId);
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  // Reset when slide changes
  useEffect(() => {
    if (prevSlideIdRef.current !== slideId) {
      if (audioRef.current) {
        audioRef.current.onended = null; // prevent stale onEnded from firing
        audioRef.current.pause();
        audioRef.current = null; // null synchronously so handlePlay doesn't replay old audio
      }
      setAudioUrl(null);
      setIsPlaying(false);
      prevSlideIdRef.current = slideId;
      if (autoPlay) {
        handlePlay();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideId, autoPlay]);

  async function handlePlay() {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    if (audioUrl && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
      return;
    }

    setIsLoading(true);
    try {
      const url = await generateSpeech(text, playbackSpeed);
      setAudioUrl(url);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        audioRef.current = null;
        setIsPlaying(false);
        onEndedRef.current?.();
      };
      audio.onerror = () => { setIsPlaying(false); setIsLoading(false); };
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      console.error('TTS error:', err);
      alert('Audio unavailable. Check your ElevenLabs API key in .env.local');
    } finally {
      setIsLoading(false);
    }
  }

  function stop() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  }

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Audio controls">
      <button
        onClick={handlePlay}
        disabled={isLoading}
        aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-400 text-white transition-colors disabled:opacity-50"
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-5 h-5" />
        ) : (
          <Play className="w-5 h-5 ml-0.5" />
        )}
      </button>

      <button
        onClick={stop}
        disabled={!isPlaying && !audioUrl}
        aria-label="Stop narration"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-400 text-white transition-colors disabled:opacity-50"
      >
        <Square className="w-4 h-4" />
      </button>

      {isPlaying && (
        <div className="flex items-center gap-1 text-blue-500" aria-live="polite" aria-label="Audio is playing">
          <Volume2 className="w-4 h-4" />
          <span className="text-sm font-medium">Playing</span>
          <span className="flex gap-0.5">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="w-1 bg-blue-500 rounded-full animate-bounce"
                style={{ height: '12px', animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </span>
        </div>
      )}
    </div>
  );
}
