import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Verse, AppTheme } from '../data/types';
import { useTheme } from '../hooks/useTheme';
import { toggleFavorite, isFavorite } from '../services/storage';

interface VerseCardProps {
  verse: Verse;
  onPress?: (verse: Verse) => void;
  onShare?: (verse: Verse) => void;
  showAnimation?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function VerseCard({
  verse,
  onPress,
  onShare,
  showAnimation = true,
  size = 'medium',
}: VerseCardProps) {
  const { theme } = useTheme();
  const [favorited, setFavorited] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    isFavorite(verse.id).then(setFavorited);

    if (showAnimation) {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.95);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(1);
      scaleAnim.setValue(1);
    }
  }, [verse.id]);

  const handleFavorite = async () => {
    const added = await toggleFavorite(verse);
    setFavorited(added);
  };

  const isLarge = size === 'large';
  const isSmall = size === 'small';

  return (
    <Animated.View
      style={[
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        isSmall && styles.smallCard,
      ]}
    >
      <TouchableOpacity
        onPress={() => onPress?.(verse)}
        activeOpacity={0.9}
        style={[styles.card, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}
      >
        <LinearGradient
          colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradient, isSmall && styles.smallGradient]}
        >
          <View style={[styles.content, isSmall && styles.smallContent]}>
            <Text
              style={[
                styles.verseText,
                { color: theme.colors.verseText },
                isSmall && styles.smallVerseText,
                isLarge && styles.largeVerseText,
              ]}
              numberOfLines={isSmall ? 3 : undefined}
            >
              {verse.text}
            </Text>

            <View style={[styles.referenceRow, isSmall && styles.smallReferenceRow]}>
              <View style={[styles.referenceAccent, { backgroundColor: theme.colors.accent }]} />
              <Text
                style={[
                  styles.referenceText,
                  { color: theme.colors.referenceText },
                  isSmall && styles.smallReferenceText,
                ]}
              >
                — {verse.reference}
              </Text>
            </View>

            {!isSmall && (
              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={handleFavorite}
                  style={[styles.actionBtn, { backgroundColor: theme.colors.surface }]}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={[styles.actionIcon, favorited && styles.favoritedIcon]}>
                    {favorited ? '❤️' : '🤍'}
                  </Text>
                </TouchableOpacity>

                {onShare && (
                  <TouchableOpacity
                    onPress={() => onShare(verse)}
                    style={[styles.actionBtn, { backgroundColor: theme.colors.surface }]}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Text style={styles.actionIcon}>📤</Text>
                  </TouchableOpacity>
                )}

                <View style={[styles.categoryBadge, { backgroundColor: theme.colors.accentLight + '20' }]}>
                  <Text style={[styles.categoryText, { color: theme.colors.accent }]}>
                    {verse.category}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const { width } = Dimensions.get('window');
const CARD_PADDING = 24;

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  gradient: {
    padding: CARD_PADDING,
  },
  smallGradient: {
    padding: 16,
  },
  content: {
    gap: 16,
  },
  smallContent: {
    gap: 8,
  },
  verseText: {
    fontSize: 20,
    lineHeight: 32,
    fontWeight: '400',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  smallVerseText: {
    fontSize: 14,
    lineHeight: 20,
  },
  largeVerseText: {
    fontSize: 24,
    lineHeight: 38,
  },
  referenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  smallReferenceRow: {
    gap: 4,
  },
  referenceAccent: {
    width: 3,
    height: 20,
    borderRadius: 2,
  },
  referenceText: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  smallReferenceText: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 16,
  },
  favoritedIcon: {
    fontSize: 16,
  },
  categoryBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  smallCard: {
    marginVertical: 4,
  },
});
