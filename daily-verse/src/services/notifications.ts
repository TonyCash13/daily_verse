import { Platform } from 'react-native';
import { ScheduledTime, Verse } from '../data/types';

let Notifications: any = null;
let Device: any = null;

// Web doesn't support expo-notifications, load only on native
if (Platform.OS !== 'web') {
  try {
    Notifications = require('expo-notifications');
    Device = require('expo-device');
  } catch {
    // Silently fail — notifications unavailable on this platform
  }
}

if (Notifications) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export async function requestPermissions(): Promise<boolean> {
  if (!Notifications || !Device?.isDevice) {
    return false;
  }

  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      return false;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('daily-verse', {
        name: 'Daily Verse',
        importance: Notifications.AndroidImportance?.HIGH || 4,
        vibrationPattern: [0, 100, 50, 100],
        lightColor: '#6C63FF',
        sound: 'gentle-chime.wav',
      });
    }

    return true;
  } catch {
    return false;
  }
}

export async function scheduleVerseNotification(
  time: ScheduledTime,
  verse: Verse
): Promise<string | undefined> {
  if (!Notifications) return undefined;

  try {
    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: time.label,
        body: `${verse.text.substring(0, 80)}... — ${verse.reference}`,
        sound: 'gentle-chime.wav',
        data: { verseId: verse.id, timeId: time.id },
        badge: 1,
        color: '#6C63FF',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes?.DAILY || 'daily',
        hour: time.hour,
        minute: time.minute,
      },
    });

    return identifier;
  } catch {
    return undefined;
  }
}

export async function cancelScheduledNotifications(): Promise<void> {
  if (!Notifications) return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {}
}

export async function rescheduleAllNotifications(
  times: ScheduledTime[],
  getVerseForTime: (time: ScheduledTime) => Verse
): Promise<void> {
  await cancelScheduledNotifications();

  const enabledTimes = times.filter((t) => t.enabled);
  for (const time of enabledTimes) {
    const verse = getVerseForTime(time);
    await scheduleVerseNotification(time, verse);
  }
}

export async function sendImmediateNotification(verse: Verse, title?: string): Promise<void> {
  if (!Notifications) return;
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: title || 'Daily Verse',
        body: `${verse.text.substring(0, 80)}... — ${verse.reference}`,
        sound: 'gentle-chime.wav',
        data: { verseId: verse.id },
      },
      trigger: null,
    });
  } catch {}
}
