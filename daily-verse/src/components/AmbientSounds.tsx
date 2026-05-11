import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { useTheme } from '../hooks/useTheme';
import { getAmbientSounds, playAmbientSound, stopAmbientSound, setAmbientVolume, AmbientTrack } from '../services/audio';
import { savePreferences, loadPreferences } from '../services/storage';

export default function AmbientSoundsPanel() {
  const { theme } = useTheme();
  const [tracks] = useState(getAmbientSounds());
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    loadPreferences().then((prefs) => {
      if (prefs.ambientSound) {
        setActiveTrack(prefs.ambientSound);
        playAmbientSound(prefs.ambientSound, prefs.ambientSoundVolume);
      }
      setVolume(prefs.ambientSoundVolume);
    });

    return () => {
      stopAmbientSound();
    };
  }, []);

  const handleToggle = async (track: AmbientTrack) => {
    if (activeTrack === track.id) {
      await stopAmbientSound();
      setActiveTrack(null);
      await savePreferences({ ambientSound: null });
    } else {
      await playAmbientSound(track.id, volume);
      setActiveTrack(track.id);
      await savePreferences({ ambientSound: track.id });
    }
  };

  const handleVolume = async (value: number) => {
    setVolume(value);
    await setAmbientVolume(value);
    await savePreferences({ ambientSoundVolume: value });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Ambient Sounds</Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Choose a sound to accompany your reflection
      </Text>

      <View style={styles.grid}>
        {tracks.map((track) => {
          const isActive = activeTrack === track.id;

          return (
            <TouchableOpacity
              key={track.id}
              onPress={() => handleToggle(track)}
              activeOpacity={0.7}
              style={[
                styles.track,
                {
                  backgroundColor: isActive
                    ? theme.colors.accent + '20'
                    : theme.colors.cardBackground,
                  borderColor: isActive ? theme.colors.accent : theme.colors.border,
                },
              ]}
            >
              <Text style={styles.trackIcon}>
                {isActive ? '🔊' : track.icon}
              </Text>
              <Text
                style={[
                  styles.trackName,
                  { color: isActive ? theme.colors.accent : theme.colors.text },
                ]}
                numberOfLines={1}
              >
                {track.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeTrack && (
        <View style={styles.volumeRow}>
          <Text style={[styles.volumeLabel, { color: theme.colors.textSecondary }]}>
            Volume
          </Text>
          <View style={styles.sliderRow}>
            <Text style={styles.volumeIcon}>🔈</Text>
            <Slider
              style={styles.slider}
              value={volume}
              onValueChange={handleVolume}
              minimumValue={0}
              maximumValue={1}
              step={0.05}
              minimumTrackTintColor={theme.colors.accent}
              maximumTrackTintColor={theme.colors.border}
              thumbTintColor={theme.colors.accent}
            />
            <Text style={styles.volumeIcon}>🔊</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 20,
    margin: 20,
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  trackIcon: {
    fontSize: 16,
  },
  trackName: {
    fontSize: 13,
    fontWeight: '500',
  },
  volumeRow: {
    gap: 8,
    marginTop: 8,
  },
  volumeLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  volumeIcon: {
    fontSize: 14,
  },
});
