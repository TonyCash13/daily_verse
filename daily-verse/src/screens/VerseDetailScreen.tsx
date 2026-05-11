import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../hooks/useTheme';
import { Verse } from '../data/types';
import { toggleFavorite, isFavorite } from '../services/storage';
import { shareVerseAsText } from '../services/sharing';
import { getVersesByCategory } from '../data/verses';

export default function VerseDetailScreen({ route, navigation }: any) {
  const { verse } = route.params as { verse: Verse };
  const { theme } = useTheme();
  const [favorited, setFavorited] = useState(false);
  const [relatedVerses, setRelatedVerses] = useState<Verse[]>([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    isFavorite(verse.id).then(setFavorited);
    setRelatedVerses(
      getVersesByCategory(verse.category)
        .filter((v) => v.id !== verse.id)
        .slice(0, 5)
    );

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [verse.id]);

  const handleFavorite = async () => {
    const added = await toggleFavorite(verse);
    setFavorited(added);
  };

  const handleShare = () => {
    shareVerseAsText(verse);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.colors.statusBar} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backBtn, { backgroundColor: theme.colors.surface }]}
        >
          <Text style={[styles.backArrow, { color: theme.colors.text }]}>←</Text>
        </TouchableOpacity>

        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Verse Content */}
          <View style={styles.verseContainer}>
            <Text style={[styles.categoryTag, { color: theme.colors.accent }]}>
              {verse.category}
            </Text>

            <Text style={[styles.verseText, { color: theme.colors.verseText }]}>
              {verse.text}
            </Text>

            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

            <Text style={[styles.reference, { color: theme.colors.referenceText }]}>
              — {verse.reference}
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={handleFavorite}
              style={[styles.actionBtn, { backgroundColor: theme.colors.surface }]}
            >
              <Text style={styles.actionIcon}>
                {favorited ? '❤️' : '🤍'}
              </Text>
              <Text style={[styles.actionLabel, { color: theme.colors.text }]}>
                {favorited ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleShare}
              style={[styles.actionBtn, { backgroundColor: theme.colors.surface }]}
            >
              <Text style={styles.actionIcon}>📤</Text>
              <Text style={[styles.actionLabel, { color: theme.colors.text }]}>
                Share
              </Text>
            </TouchableOpacity>
          </View>

          {/* Related Verses */}
          {relatedVerses.length > 0 && (
            <View style={styles.relatedSection}>
              <Text style={[styles.relatedTitle, { color: theme.colors.text }]}>
                More on {verse.category}
              </Text>
              {relatedVerses.map((rel) => (
                <TouchableOpacity
                  key={rel.id}
                  onPress={() => navigation.replace('VerseDetail', { verse: rel })}
                  style={[styles.relatedCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}
                >
                  <Text
                    style={[styles.relatedText, { color: theme.colors.verseText }]}
                    numberOfLines={2}
                  >
                    {rel.text}
                  </Text>
                  <Text style={[styles.relatedRef, { color: theme.colors.referenceText }]}>
                    — {rel.reference}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Animated.View>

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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  backArrow: {
    fontSize: 22,
    fontWeight: '500',
  },
  verseContainer: {
    marginBottom: 32,
  },
  categoryTag: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  verseText: {
    fontSize: 26,
    lineHeight: 40,
    fontWeight: '400',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    marginVertical: 20,
    opacity: 0.3,
  },
  reference: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 16,
    flex: 1,
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 16,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  relatedSection: {
    gap: 12,
  },
  relatedTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  relatedCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  relatedText: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  relatedRef: {
    fontSize: 12,
    fontWeight: '500',
  },
});
