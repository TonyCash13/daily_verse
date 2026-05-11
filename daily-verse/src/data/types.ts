export type VerseCategory =
  | 'Hope'
  | 'Love'
  | 'Anxiety'
  | 'Strength'
  | 'Faith'
  | 'Motivation'
  | 'Healing'
  | 'Loneliness';

export interface Verse {
  id: string;
  text: string;
  reference: string;
  category: VerseCategory;
  tags?: string[];
}

export type ThemeId = 'dark' | 'parchment' | 'minimal-white' | 'gold';

export interface AppTheme {
  id: ThemeId;
  name: string;
  description: string;
  isPremium: boolean;
  colors: {
    background: string;
    backgroundSecondary: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    accentLight: string;
    cardBackground: string;
    border: string;
    navBar: string;
    statusBar: 'light' | 'dark';
    gradientStart: string;
    gradientEnd: string;
    widgetBackground: string;
    verseText: string;
    referenceText: string;
  };
  typography: {
    fontFamily?: string;
    headingFont?: string;
    bodyFont?: string;
  };
}

export interface ScheduledTime {
  id: string;
  label: string;
  hour: number;
  minute: number;
  enabled: boolean;
  category?: VerseCategory;
}

export interface UserPreferences {
  theme: ThemeId;
  selectedCategories: VerseCategory[];
  scheduledTimes: ScheduledTime[];
  dailyRandom: boolean;
  language: string;
  ambientSound: string | null;
  ambientSoundVolume: number;
}

export interface WidgetSize {
  id: 'small' | 'medium' | 'large';
  name: string;
  width: number;
  height: number;
}
