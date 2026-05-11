import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../hooks/useTheme';
import { themes } from '../themes';
import { ThemeId } from '../data/types';

export default function ThemesScreen({ navigation }: any) {
  const { themeId, theme, changeTheme } = useTheme();

  const themeList = Object.values(themes);

  const handleSelect = async (id: ThemeId) => {
    await changeTheme(id);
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
          <Text style={[styles.title, { color: theme.colors.text }]}>Choose Theme</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.grid}>
          {themeList.map((t) => {
            const isActive = themeId === t.id;

            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => handleSelect(t.id as ThemeId)}
                activeOpacity={0.8}
                style={[
                  styles.themeCard,
                  isActive && { borderColor: t.colors.accent, borderWidth: 2 },
                ]}
              >
                <LinearGradient
                  colors={[t.colors.gradientStart, t.colors.gradientEnd]}
                  style={styles.themePreview}
                >
                  {/* Mini widget preview */}
                  <View style={[styles.miniWidget, { backgroundColor: t.colors.widgetBackground }]}>
                    <Text style={[styles.miniQuote, { color: t.colors.verseText }]}>
                      "Be still, and know..."
                    </Text>
                    <Text style={[styles.miniRef, { color: t.colors.referenceText }]}>
                      — Psalm 46:10
                    </Text>
                  </View>
                </LinearGradient>

                <View style={styles.themeInfo}>
                  <View style={styles.themeNameRow}>
                    <Text style={[styles.themeName, { color: theme.colors.text }]}>
                      {t.name}
                    </Text>
                  </View>
                  <Text style={[styles.themeDesc, { color: theme.colors.textSecondary }]}>
                    {t.description}
                  </Text>
                  {isActive && (
                    <View style={[styles.activeBadge, { backgroundColor: t.colors.accent }]}>
                      <Text style={[styles.activeText, { color: t.colors.background }]}>Active</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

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
    marginBottom: 20,
  },
  backBtn: {
    fontSize: 24,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  grid: {
    paddingHorizontal: 20,
    gap: 20,
  },
  themeCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  themePreview: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  miniWidget: {
    padding: 14,
    borderRadius: 12,
    width: '100%',
    gap: 6,
  },
  miniQuote: {
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  miniRef: {
    fontSize: 11,
    fontWeight: '500',
  },
  themeInfo: {
    padding: 16,
    gap: 4,
  },
  themeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeName: {
    fontSize: 16,
    fontWeight: '600',
  },
  themeDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  activeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
