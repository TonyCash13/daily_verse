import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../hooks/useTheme';
import { useDailyVerse, useRandomVerse } from '../hooks/useVerses';
import { useSchedule } from '../hooks/useSchedule';
import VerseCard from '../components/VerseCard';
import CategorySelector from '../components/CategorySelector';
import WidgetPreview from '../components/WidgetPreview';
import DonateBadge from '../components/PremiumBadge';
import { Verse, VerseCategory } from '../data/types';
import { shareVerseAsText } from '../services/sharing';
import { loadPreferences } from '../services/storage';
import { t } from '../i18n';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const { theme } = useTheme();
  const { verse: dailyVerse, loading: dailyLoading } = useDailyVerse();
  const { times } = useSchedule();
  const [selectedCategory, setSelectedCategory] = useState<VerseCategory | null>(null);
  const [categoryKey, setCategoryKey] = useState(0);
  const { verse: randomVerse, getNew } = useRandomVerse(selectedCategory || undefined);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting(t('home.morning'));
    else if (hour < 17) setGreeting(t('home.afternoon'));
    else if (hour < 21) setGreeting(t('home.evening'));
    else setGreeting(t('home.night'));
  }, []);

  // Refresh random verse every time user taps a category (even the same one)
  useEffect(() => {
    if (selectedCategory) {
      getNew();
    }
  }, [categoryKey]);

  const handleCategorySelect = (cat: VerseCategory | null) => {
    setSelectedCategory(cat);
    setCategoryKey((k) => k + 1);
  };

  const activeVerse = selectedCategory ? randomVerse : dailyVerse;
  const nextTime = times.find((t) => t.enabled);

  const handleShare = (verse: Verse) => {
    shareVerseAsText(verse);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.colors.statusBar} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.colors.textSecondary }]}>
              {t('home.greeting', { timeOfDay: greeting.toLowerCase() })}
            </Text>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Daily Verse
            </Text>
          </View>
          <View style={styles.headerRight}>
            <DonateBadge />
            <TouchableOpacity
              onPress={() => navigation.navigate('Settings')}
              style={[styles.settingsBtn, { backgroundColor: theme.colors.surface }]}
            >
              <Text style={styles.settingsIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Today's Verse Card */}
        {dailyVerse && (
          <View style={styles.dailySection}>
            <Text style={[styles.sectionLabel, { color: theme.colors.accent }]}>
              {t('home.todaysVerse')}
            </Text>
            <VerseCard
              verse={dailyVerse}
              onPress={(v) => navigation.navigate('VerseDetail', { verse: v })}
              onShare={handleShare}
              size="large"
            />
          </View>
        )}

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('categories.title')}
          </Text>
        </View>
        <CategorySelector
          selected={[]}
          onToggle={() => {}}
          singleSelect
          selectedCategory={selectedCategory}
          onSelect={handleCategorySelect}
        />

        {/* Random Verse by Category */}
        {selectedCategory && randomVerse && (
          <View style={styles.dailySection}>
            <View style={styles.categoryHeader}>
              <Text style={[styles.sectionLabel, { color: theme.colors.accent }]}>
                {selectedCategory}
              </Text>
              <TouchableOpacity onPress={getNew}>
                <Text style={[styles.refreshLink, { color: theme.colors.accent }]}>
                  Refresh
                </Text>
              </TouchableOpacity>
            </View>
            <VerseCard
              verse={randomVerse}
              onPress={(v) => navigation.navigate('VerseDetail', { verse: v })}
              onShare={handleShare}
            />
          </View>
        )}

        {/* Widget Preview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('home.widgetPreview')}
          </Text>
        </View>
        {dailyVerse && (
          <View style={styles.widgetShowcase}>
            <WidgetPreview verse={dailyVerse} size="small" />
            <WidgetPreview verse={dailyVerse} size="medium" />
          </View>
        )}

        {/* Next Scheduled Time */}
        {nextTime && (
          <View style={[styles.nextSchedule, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.nextLabel, { color: theme.colors.textSecondary }]}>
              {t('home.nextScheduled')}
            </Text>
            <Text style={[styles.nextTime, { color: theme.colors.text }]}>
              {nextTime.label} — {nextTime.hour.toString().padStart(2, '0')}:{nextTime.minute.toString().padStart(2, '0')}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Schedule')}>
              <Text style={[styles.editLink, { color: theme.colors.accent }]}>
                Edit Schedule
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Donate prompt */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Donate')}
          activeOpacity={0.9}
          style={[styles.donatePrompt, { backgroundColor: theme.colors.surface }]}
        >
          <Text style={styles.donatePromptIcon}>☕</Text>
          <View style={styles.donatePromptText}>
            <Text style={[styles.donatePromptTitle, { color: theme.colors.text }]}>
              {t('home.support')}
            </Text>
            <Text style={[styles.donatePromptDesc, { color: theme.colors.textSecondary }]}>
              {t('donate.subtitle')}
            </Text>
          </View>
          <Text style={[styles.donatePromptArrow, { color: theme.colors.accent }]}>→</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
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
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 18,
  },
  dailySection: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginLeft: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 4,
  },
  refreshLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  widgetShowcase: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  nextSchedule: {
    marginHorizontal: 20,
    marginTop: 24,
    padding: 20,
    borderRadius: 16,
    gap: 6,
  },
  nextLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  nextTime: {
    fontSize: 18,
    fontWeight: '600',
  },
  editLink: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  donatePrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  donatePromptIcon: {
    fontSize: 24,
  },
  donatePromptText: {
    flex: 1,
  },
  donatePromptTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  donatePromptDesc: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 2,
  },
  donatePromptArrow: {
    fontSize: 18,
    fontWeight: '600',
  },
});
