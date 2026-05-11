import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserPreferences, ScheduledTime, VerseCategory, Verse } from '../data/types';

const KEYS = {
  PREFERENCES: '@dailyverse:preferences',
  FAVORITES: '@dailyverse:favorites',
  LAST_VERSES: '@dailyverse:lastVerses',
  DAILY_DATE: '@dailyverse:dailyDate',
  DAILY_VERSE: '@dailyverse:dailyVerse',
};

const DEFAULT_TIMES: ScheduledTime[] = [
  { id: 'morning', label: 'Morning', hour: 7, minute: 0, enabled: true, category: 'Hope' },
  { id: 'midday', label: 'Midday Reflection', hour: 12, minute: 0, enabled: true, category: 'Strength' },
  { id: 'afternoon', label: 'Afternoon Calm', hour: 15, minute: 0, enabled: false, category: 'Anxiety' },
  { id: 'evening', label: 'Evening Peace', hour: 18, minute: 0, enabled: true, category: 'Faith' },
  { id: 'sleep', label: 'Before Sleep', hour: 21, minute: 0, enabled: true, category: 'Healing' },
];

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  selectedCategories: ['Hope', 'Love', 'Strength', 'Faith', 'Healing'],
  scheduledTimes: DEFAULT_TIMES,
  dailyRandom: true,
  language: 'en',
  ambientSound: null,
  ambientSoundVolume: 0.5,
};

export async function loadPreferences(): Promise<UserPreferences> {
  try {
    const json = await AsyncStorage.getItem(KEYS.PREFERENCES);
    if (json) {
      return { ...DEFAULT_PREFERENCES, ...JSON.parse(json) };
    }
    return DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export async function savePreferences(prefs: Partial<UserPreferences>): Promise<void> {
  const current = await loadPreferences();
  const updated = { ...current, ...prefs };
  await AsyncStorage.setItem(KEYS.PREFERENCES, JSON.stringify(updated));
}

export async function loadFavorites(): Promise<Verse[]> {
  try {
    const json = await AsyncStorage.getItem(KEYS.FAVORITES);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export async function toggleFavorite(verse: Verse): Promise<boolean> {
  const favorites = await loadFavorites();
  const exists = favorites.find((f) => f.id === verse.id);
  const updated = exists
    ? favorites.filter((f) => f.id !== verse.id)
    : [verse, ...favorites];
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(updated));
  return !exists;
}

export async function isFavorite(verseId: string): Promise<boolean> {
  const favorites = await loadFavorites();
  return favorites.some((f) => f.id === verseId);
}

export async function getLastVerses(): Promise<Verse[]> {
  try {
    const json = await AsyncStorage.getItem(KEYS.LAST_VERSES);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export async function addToLastVerses(verse: Verse): Promise<void> {
  const recent = await getLastVerses();
  const updated = [verse, ...recent.filter((v) => v.id !== verse.id)].slice(0, 10);
  await AsyncStorage.setItem(KEYS.LAST_VERSES, JSON.stringify(updated));
}

export async function resetAllData(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}
