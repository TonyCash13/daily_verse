import { Platform } from 'react-native';

export interface AmbientTrack {
  id: string;
  name: string;
  file: any;
  hasFile: boolean;
  icon: string;
}

const AMBIENT_SOUNDS: AmbientTrack[] = [
  { id: 'rain', name: 'Soft Rain', file: null, hasFile: false, icon: '🌧️' },
  { id: 'ocean', name: 'Ocean Waves', file: null, hasFile: false, icon: '🌊' },
  { id: 'forest', name: 'Forest Birds', file: null, hasFile: false, icon: '🌲' },
  { id: 'wind', name: 'Gentle Wind', file: null, hasFile: false, icon: '🍃' },
  { id: 'piano', name: 'Calm Piano', file: null, hasFile: false, icon: '🎹' },
  { id: 'singing-bowls', name: 'Singing Bowls', file: null, hasFile: false, icon: '🔔' },
  { id: 'meditation', name: 'Guided Meditation', file: null, hasFile: false, icon: '🧘' },
];

let soundObject: any = null;
let isPlaying = false;

// expo-av may not be available on web, load lazily
function getAudio(): any | null {
  try {
    if (Platform.OS !== 'web') {
      return require('expo-av');
    }
  } catch {}
  return null;
}

export async function configureAudio(): Promise<void> {
  const ExpoAV = getAudio();
  if (!ExpoAV) return;

  try {
    await ExpoAV.Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
      interruptionModeIOS: ExpoAV.InterruptionModeIOS?.DUCK_OTHERS,
      interruptionModeAndroid: ExpoAV.InterruptionModeAndroid?.DUCK_OTHERS,
    });
  } catch {}
}

export function getAmbientSounds(): AmbientTrack[] {
  return AMBIENT_SOUNDS;
}

export function getAmbientSoundById(id: string): AmbientTrack | undefined {
  return AMBIENT_SOUNDS.find((s) => s.id === id);
}

export async function playAmbientSound(
  trackId: string,
  volume: number = 0.5
): Promise<void> {
  try {
    await stopAmbientSound();

    const track = getAmbientSoundById(trackId);
    if (!track) return;

    if (!track.hasFile || !track.file) {
      console.warn(`Sound file for "${trackId}" not found. Add it to assets/sounds/ to enable playback.`);
      return;
    }

    const ExpoAV = getAudio();
    if (!ExpoAV) return;

    const { sound } = await ExpoAV.Audio.Sound.createAsync(track.file, {
      isLooping: true,
      volume: Math.max(0, Math.min(1, volume)),
      shouldPlay: true,
    });

    soundObject = sound;
    isPlaying = true;
  } catch (error) {
    console.warn('Failed to play ambient sound:', error);
  }
}

export async function stopAmbientSound(): Promise<void> {
  if (soundObject) {
    try {
      await soundObject.stopAsync();
      await soundObject.unloadAsync();
    } catch {}
    soundObject = null;
    isPlaying = false;
  }
}

export async function setAmbientVolume(volume: number): Promise<void> {
  if (soundObject) {
    try {
      await soundObject.setVolumeAsync(Math.max(0, Math.min(1, volume)));
    } catch {}
  }
}

export function getIsPlaying(): boolean {
  return isPlaying;
}

export async function cleanupAudio(): Promise<void> {
  await stopAmbientSound();
}
