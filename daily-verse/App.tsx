import React, { Component, useEffect, useState } from 'react';
import { StatusBar, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { useTheme } from './src/hooks/useTheme';
import { configureAudio } from './src/services/audio';
import { requestPermissions } from './src/services/notifications';
import { rescheduleAllNotifications } from './src/services/notifications';
import { loadPreferences } from './src/services/storage';
import { getRandomVerse } from './src/data/verses';

class ErrorBoundary extends Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0D0D1A', padding: 24 }}>
          <Text style={{ color: '#E74C3C', fontSize: 20, fontWeight: '700', marginBottom: 12 }}>Something went wrong</Text>
          <Text style={{ color: '#9A9AB0', fontSize: 14, textAlign: 'center', fontFamily: 'monospace' }}>
            {this.state.error.message}
          </Text>
          <Text style={{ color: '#6C63FF', fontSize: 12, marginTop: 20 }}>
            {this.state.error.stack?.split('\n').slice(0, 3).join('\n')}
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const { theme, loading } = useTheme();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function initialize() {
      try {
        // Configure audio for ambient sounds
        await configureAudio();

        // Request notification permissions
        await requestPermissions();

        // Load preferences and reschedule notifications
        const prefs = await loadPreferences();
        if (prefs.scheduledTimes.some((t) => t.enabled)) {
          await rescheduleAllNotifications(
            prefs.scheduledTimes,
            (time) => getRandomVerse(time.category)
          );
        }
      } catch (error) {
        console.warn('Initialization error:', error);
      }
      setReady(true);
    }

    initialize();
  }, []);

  if (loading || !ready) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: '#0D0D1A' }]}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.loadingIcon}>✦</Text>
        <ActivityIndicator size="large" color="#6C63FF" style={styles.spinner} />
        <Text style={styles.loadingText}>Daily Verse</Text>
        <Text style={styles.loadingSubtext}>Preparing your quiet moment...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer
      theme={{
        dark: theme.id === 'dark' || theme.id === 'gold',
        colors: {
          primary: theme.colors.accent,
          background: theme.colors.background,
          card: theme.colors.cardBackground,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.accent,
        },
      }}
    >
      <StatusBar
        barStyle={theme.colors.statusBar}
        backgroundColor={theme.colors.background}
      />
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AppContent />
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D0D1A',
    gap: 8,
  },
  loadingIcon: {
    fontSize: 48,
    color: '#6C63FF',
    marginBottom: 16,
  },
  spinner: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#E8E8F0',
    letterSpacing: 0.5,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#9A9AB0',
    fontWeight: '400',
  },
});
