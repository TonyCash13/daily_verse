import { Platform, Share, View } from 'react-native';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import { Verse, AppTheme } from '../data/types';

export async function shareVerseAsText(verse: Verse): Promise<void> {
  try {
    await Share.share({
      message: `"${verse.text}"\n\n— ${verse.reference}\n\nvia Daily Verse`,
      title: 'Daily Verse',
    });
  } catch (error) {
    console.warn('Share failed:', error);
  }
}

export async function captureVerseImage(
  viewRef: View,
  theme: AppTheme
): Promise<string | null> {
  try {
    const uri = await ViewShot.captureRef(viewRef, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });
    return uri;
  } catch (error) {
    console.warn('Image capture failed:', error);
    return null;
  }
}

export async function shareVerseImage(verse: Verse, theme: AppTheme): Promise<void> {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      await shareVerseAsText(verse);
      return;
    }

    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      await shareVerseAsText(verse);
      return;
    }

    await Sharing.shareAsync('placeholder-path', {
      dialogTitle: 'Share Daily Verse',
      mimeType: 'image/png',
    });
  } catch (error) {
    console.warn('Share failed:', error);
    await shareVerseAsText(verse);
  }
}

export async function downloadToGallery(uri: string): Promise<boolean> {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') return false;

    await MediaLibrary.saveToLibraryAsync(uri);
    return true;
  } catch {
    return false;
  }
}
