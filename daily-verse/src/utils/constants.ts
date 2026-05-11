import { WidgetSize } from '../data/types';

export const APP_NAME = 'Daily Verse';
export const APP_VERSION = '1.0.0';

export const WIDGET_SIZES: WidgetSize[] = [
  { id: 'small', name: 'Small', width: 155, height: 155 },
  { id: 'medium', name: 'Medium', width: 330, height: 155 },
  { id: 'large', name: 'Large', width: 330, height: 330 },
];

export const AMBIENT_SOUND_IDS = ['rain', 'ocean', 'forest', 'wind', 'piano', 'singing-bowls', 'meditation'] as const;

export const NOTIFICATION_CHANNEL_ID = 'daily-verse';
export const NOTIFICATION_SOUND = 'gentle-chime.wav';

export const STORAGE_KEYS = {
  PREFERENCES: '@dailyverse:preferences',
  FAVORITES: '@dailyverse:favorites',
  LAST_VERSES: '@dailyverse:lastVerses',
  DAILY_DATE: '@dailyverse:dailyDate',
  DAILY_VERSE: '@dailyverse:dailyVerse',
};

export const ANIMATION_DURATION = 800;
export const FADE_DURATION = 600;
