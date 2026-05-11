import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  StatusBar,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { loadPreferences, savePreferences, resetAllData } from '../services/storage';
import AmbientSoundsPanel from '../components/AmbientSounds';

interface SettingsRowProps {
  icon: string;
  label: string;
  onPress?: () => void;
  right?: React.ReactNode;
  subtitle?: string;
}

function SettingsRow({ icon, label, onPress, right, subtitle }: SettingsRowProps) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      style={[styles.row, { borderBottomColor: theme.colors.border }]}
      activeOpacity={onPress ? 0.6 : 1}
    >
      <Text style={styles.rowIcon}>{icon}</Text>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, { color: theme.colors.text }]}>{label}</Text>
        {subtitle && (
          <Text style={[styles.rowSubtitle, { color: theme.colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {right || (onPress && <Text style={[styles.rowArrow, { color: theme.colors.textSecondary }]}>→</Text>)}
    </TouchableOpacity>
  );
}

export default function SettingsScreen({ navigation }: any) {
  const { theme } = useTheme();
  const [dailyRandom, setDailyRandom] = useState(true);

  React.useEffect(() => {
    loadPreferences().then((prefs) => setDailyRandom(prefs.dailyRandom));
  }, []);

  const toggleDailyRandom = async (value: boolean) => {
    setDailyRandom(value);
    await savePreferences({ dailyRandom: value });
  };

  const handleReset = () => {
    Alert.alert('Reset All Data', 'Are you sure? This will erase all your preferences.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await resetAllData();
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.colors.statusBar} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={[styles.backBtn, { color: theme.colors.text }]}>←</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
            Preferences
          </Text>

          <SettingsRow
            icon="🎨"
            label="Theme"
            subtitle={theme.name}
            onPress={() => navigation.navigate('Themes')}
          />

          <SettingsRow
            icon="⏰"
            label="Schedule"
            subtitle="Manage verse delivery times"
            onPress={() => navigation.navigate('Schedule')}
          />

          <View style={[styles.row, { borderBottomColor: theme.colors.border }]}>
            <Text style={styles.rowIcon}>🔀</Text>
            <View style={styles.rowContent}>
              <Text style={[styles.rowLabel, { color: theme.colors.text }]}>
                Daily Random Verse
              </Text>
              <Text style={[styles.rowSubtitle, { color: theme.colors.textSecondary }]}>
                Get a new random verse each day
              </Text>
            </View>
            <Switch
              value={dailyRandom}
              onValueChange={toggleDailyRandom}
              trackColor={{ false: theme.colors.border, true: theme.colors.accent + '60' }}
              thumbColor={dailyRandom ? theme.colors.accent : '#888'}
            />
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
            Support
          </Text>
          <SettingsRow
            icon="☕"
            label="Make a Donation"
            subtitle="Support Daily Verse development"
            onPress={() => navigation.navigate('Donate')}
          />
        </View>

        {/* Ambient Sounds */}
        <AmbientSoundsPanel />

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
            About
          </Text>
          <SettingsRow icon="📖" label="Daily Verse" subtitle="Version 1.0.0" />
          <SettingsRow icon="🔒" label="Privacy Policy" />
          <SettingsRow icon="📄" label="Terms of Service" />
        </View>

        {/* Reset */}
        <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
          <Text style={styles.resetText}>Reset All Data</Text>
        </TouchableOpacity>

        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  backBtn: {
    fontSize: 24,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  rowIcon: {
    fontSize: 20,
    width: 32,
    textAlign: 'center',
  },
  rowContent: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  rowSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  rowArrow: {
    fontSize: 18,
  },
  resetBtn: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  resetText: {
    fontSize: 14,
    color: '#E74C3C',
    fontWeight: '500',
  },
});
