import { Platform, NativeModules } from 'react-native';
import { Verse } from '../data/types';

const { DailyVerseWidgetModule } = NativeModules;

export async function updateWidgetVerse(verse: Verse): Promise<void> {
  try {
    const data = {
      verseText: verse.text,
      reference: verse.reference,
      category: verse.category,
      theme: 'dark',
    };

    if (Platform.OS === 'ios') {
      const userDefaults = NativeModules.DailyVerseWidgetModule;
      if (userDefaults) {
        await userDefaults.setValueForKey(data.verseText, 'current_verse_text');
        await userDefaults.setValueForKey(data.reference, 'current_reference');
        await userDefaults.setValueForKey(data.category, 'current_category');
        // Trigger widget refresh
        if (NativeModules.WidgetCenter) {
          NativeModules.WidgetCenter.reloadAllTimelines();
        }
      }
    } else if (Platform.OS === 'android') {
      if (DailyVerseWidgetModule) {
        DailyVerseWidgetModule.updateWidget(
          data.verseText,
          data.reference
        );
      }
    }
  } catch (error) {
    console.warn('Widget update failed:', error);
  }
}

export async function refreshWidgets(): Promise<void> {
  try {
    if (Platform.OS === 'ios' && NativeModules.WidgetCenter) {
      NativeModules.WidgetCenter.reloadAllTimelines();
    }
  } catch (error) {
    console.warn('Widget refresh failed:', error);
  }
}
