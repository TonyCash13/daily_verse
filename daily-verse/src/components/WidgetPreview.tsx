import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Verse, AppTheme, WidgetSize } from '../data/types';
import { useTheme } from '../hooks/useTheme';

interface WidgetPreviewProps {
  verse: Verse;
  size?: WidgetSize['id'];
  showFrame?: boolean;
}

export default function WidgetPreview({
  verse,
  size = 'medium',
  showFrame = true,
}: WidgetPreviewProps) {
  const { theme } = useTheme();

  const dimensions = {
    small: { width: 155, height: 155, fontSize: 13, lineHeight: 18, refSize: 10 },
    medium: { width: 330, height: 155, fontSize: 15, lineHeight: 22, refSize: 11 },
    large: { width: 330, height: 330, fontSize: 20, lineHeight: 30, refSize: 13 },
  };

  const dim = dimensions[size];
  const isSmall = size === 'small';

  return (
    <View style={showFrame ? styles.frame : undefined}>
      <LinearGradient
        colors={[theme.colors.widgetBackground, theme.colors.backgroundSecondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.widget,
          {
            width: dim.width,
            minHeight: dim.height,
            backgroundColor: theme.colors.widgetBackground,
            borderRadius: size === 'small' ? 16 : 20,
          },
          !showFrame && { borderRadius: 0 },
        ]}
      >
        {!isSmall && (
          <View style={styles.header}>
            <Text style={[styles.headerIcon, { color: theme.colors.accent }]}>✦</Text>
            <Text style={[styles.headerText, { color: theme.colors.textSecondary }]}>
              Daily Verse
            </Text>
          </View>
        )}

        <Text
          style={[
            styles.verseText,
            {
              color: theme.colors.verseText,
              fontSize: dim.fontSize,
              lineHeight: dim.lineHeight,
            },
          ]}
          numberOfLines={isSmall ? 4 : 6}
        >
          {verse.text.length > 100 && isSmall
            ? verse.text.substring(0, 80) + '...'
            : verse.text}
        </Text>

        <Text
          style={[
            styles.reference,
            {
              color: theme.colors.referenceText,
              fontSize: dim.refSize,
            },
          ]}
          numberOfLines={1}
        >
          — {verse.reference}
        </Text>

        {size === 'large' && (
          <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: 22,
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  widget: {
    padding: 16,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  headerIcon: {
    fontSize: 12,
  },
  headerText: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  verseText: {
    fontWeight: '400',
    fontStyle: 'italic',
    letterSpacing: 0.2,
  },
  reference: {
    fontWeight: '500',
    marginTop: 8,
  },
  date: {
    fontSize: 11,
    marginTop: 8,
    fontWeight: '400',
  },
});
