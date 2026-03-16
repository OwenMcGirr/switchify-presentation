export interface Slide {
  id: number;
  type: 'title' | 'content' | 'image' | 'demo' | 'video';
  title?: string;
  subtitle?: string;
  date?: string;
  heading?: string;
  bullets?: string[];
  callout?: string; // highlighted quote or key takeaway
  imageUrl?: string;
  videoId?: string;
  qrUrl?: string;
  speakerNotes?: string;
  audioText?: string;
}

export interface PresentationSettings {
  fontSize: 'small' | 'medium' | 'large' | 'xlarge';
  playbackSpeed: number;
  autoAdvance: boolean;
  autoAdvanceDelay: number; // seconds
  darkMode: boolean;
  showSpeakerNotes: boolean;
}

export interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  currentSlideId: number | null;
  audioUrl: string | null;
}
