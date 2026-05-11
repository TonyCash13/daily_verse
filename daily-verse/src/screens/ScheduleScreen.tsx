import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useSchedule } from '../hooks/useSchedule';
import { VerseCategory, ScheduledTime } from '../data/types';
import { CATEGORIES } from '../data/verses';

const TIME_OPTIONS = [
  { id: 'morning', label: 'Morning', icon: '🌅', defaultHour: 7, defaultMinute: 0 },
  { id: 'midday', label: 'Midday Reflection', icon: '☀️', defaultHour: 12, defaultMinute: 0 },
  { id: 'afternoon', label: 'Afternoon Calm', icon: '🌤️', defaultHour: 15, defaultMinute: 0 },
  { id: 'evening', label: 'Evening Peace', icon: '🌅', defaultHour: 18, defaultMinute: 0 },
  { id: 'sleep', label: 'Before Sleep', icon: '🌙', defaultHour: 21, defaultMinute: 0 },
];

export default function ScheduleScreen({ navigation }: any) {
  const { theme } = useTheme();
  const { times, toggleTime, updateTimeCategory, updateTimeHour } = useSchedule();

  const handleToggle = (timeId: string) => {
    toggleTime(timeId);
  };

  const handleCategoryChange = (timeId: string, category: VerseCategory | undefined) => {
    updateTimeCategory(timeId, category === undefined ? undefined : category);
  };

  const adjustHour = (time: ScheduledTime, delta: number) => {
    const newHour = Math.max(0, Math.min(23, time.hour + delta));
    updateTimeHour(time.id, newHour);
  };

  const formatTime = (hour: number, minute: number) => {
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h = hour % 12 || 12;
    return `${h}:${minute.toString().padStart(2, '0')} ${ampm}`;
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
          <Text style={[styles.title, { color: theme.colors.text }]}>Schedule</Text>
          <View style={{ width: 40 }} />
        </View>

        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Choose when to receive verses throughout your day
        </Text>

        {/* Time Cards */}
        <View style={styles.timesList}>
          {times.map((time) => {
            const timeOption = TIME_OPTIONS.find((o) => o.id === time.id);

            return (
              <View
                key={time.id}
                style={[
                  styles.timeCard,
                  {
                    backgroundColor: theme.colors.cardBackground,
                    borderColor: time.enabled ? theme.colors.accent + '40' : theme.colors.border,
                    opacity: time.enabled ? 1 : 0.5,
                  },
                ]}
              >
                <View style={styles.timeHeader}>
                  <View style={styles.timeInfo}>
                    <Text style={styles.timeIcon}>{timeOption?.icon || '⏰'}</Text>
                    <View>
                      <Text style={[styles.timeLabel, { color: theme.colors.text }]}>
                        {time.label}
                      </Text>
                      <Text style={[styles.timeValue, { color: theme.colors.accent }]}>
                        {formatTime(time.hour, time.minute)}
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={time.enabled}
                    onValueChange={() => handleToggle(time.id)}
                    trackColor={{ false: theme.colors.border, true: theme.colors.accent + '60' }}
                    thumbColor={time.enabled ? theme.colors.accent : '#888'}
                  />
                </View>

                {time.enabled && (
                  <>
                    {/* Hour Adjuster */}
                    <View style={styles.timeAdjuster}>
                      <TouchableOpacity
                        onPress={() => adjustHour(time, -1)}
                        style={[styles.adjustBtn, { backgroundColor: theme.colors.surface }]}
                      >
                        <Text style={[styles.adjustBtnText, { color: theme.colors.text }]}>−</Text>
                      </TouchableOpacity>
                      <Text style={[styles.adjustTime, { color: theme.colors.text }]}>
                        {formatTime(time.hour, time.minute)}
                      </Text>
                      <TouchableOpacity
                        onPress={() => adjustHour(time, 1)}
                        style={[styles.adjustBtn, { backgroundColor: theme.colors.surface }]}
                      >
                        <Text style={[styles.adjustBtnText, { color: theme.colors.text }]}>+</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Category Match */}
                    <View style={styles.categoryMatch}>
                      <Text style={[styles.categoryLabel, { color: theme.colors.textSecondary }]}>
                        Verse Category
                      </Text>
                      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                        <TouchableOpacity
                          onPress={() => handleCategoryChange(time.id, undefined)}
                          style={[
                            styles.categoryChip,
                            {
                              backgroundColor: !time.category ? theme.colors.accent + '20' : theme.colors.surface,
                              borderColor: !time.category ? theme.colors.accent : theme.colors.border,
                            },
                          ]}
                        >
                          <Text style={[styles.categoryChipText, { color: !time.category ? theme.colors.accent : theme.colors.textSecondary }]}>
                            Random
                          </Text>
                        </TouchableOpacity>
                        {CATEGORIES.map((cat) => (
                          <TouchableOpacity
                            key={cat.id}
                            onPress={() => handleCategoryChange(time.id, cat.id)}
                            style={[
                              styles.categoryChip,
                              {
                                backgroundColor: time.category === cat.id ? cat.color + '20' : theme.colors.surface,
                                borderColor: time.category === cat.id ? cat.color : theme.colors.border,
                              },
                            ]}
                          >
                            <Text style={styles.chipIcon}>{cat.icon}</Text>
                            <Text style={[styles.categoryChipText, { color: time.category === cat.id ? cat.color : theme.colors.textSecondary }]}>
                              {cat.id}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </>
                )}
              </View>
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
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  backBtn: {
    fontSize: 24,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  timesList: {
    gap: 16,
  },
  timeCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 16,
  },
  timeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timeIcon: {
    fontSize: 24,
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeValue: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },
  timeAdjuster: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  adjustBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adjustBtnText: {
    fontSize: 22,
    fontWeight: '500',
  },
  adjustTime: {
    fontSize: 18,
    fontWeight: '600',
    minWidth: 80,
    textAlign: 'center',
  },
  categoryMatch: {
    gap: 8,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 6,
  },
  chipIcon: {
    fontSize: 12,
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
