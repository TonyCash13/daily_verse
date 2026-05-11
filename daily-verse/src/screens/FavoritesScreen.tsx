import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../hooks/useTheme';
import { Verse } from '../data/types';
import { loadFavorites } from '../services/storage';
import VerseCard from '../components/VerseCard';
import { shareVerseAsText } from '../services/sharing';

export default function FavoritesScreen({ navigation }: any) {
  const { theme } = useTheme();
  const [favorites, setFavorites] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadFavorites().then((verses) => {
        setFavorites(verses);
        setLoading(false);
      });
    }, [])
  );

  const handleShare = (verse: Verse) => {
    shareVerseAsText(verse);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.colors.statusBar} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backBtn, { color: theme.colors.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.colors.text }]}>Favorites</Text>
        <View style={{ width: 40 }} />
      </View>

      {favorites.length === 0 && !loading ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🤍</Text>
          <Text style={[styles.emptyText, { color: theme.colors.text }]}>
            No favorites yet
          </Text>
          <Text style={[styles.emptyHint, { color: theme.colors.textSecondary }]}>
            Tap the heart icon on a verse to save it here
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            style={[styles.exploreBtn, { backgroundColor: theme.colors.accent }]}
          >
            <Text style={styles.exploreBtnText}>Explore Verses</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <VerseCard
              verse={item}
              onPress={(v) => navigation.navigate('VerseDetail', { verse: v })}
              onShare={handleShare}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
  },
  backBtn: {
    fontSize: 24,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
  },
  emptyHint: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  exploreBtn: {
    marginTop: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  exploreBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
