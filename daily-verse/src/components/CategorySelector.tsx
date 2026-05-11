import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { VerseCategory } from '../data/types';
import { CATEGORIES } from '../data/verses';
import { useTheme } from '../hooks/useTheme';

interface CategorySelectorProps {
  selected: VerseCategory[];
  onToggle: (category: VerseCategory) => void;
  singleSelect?: boolean;
  selectedCategory?: VerseCategory | null;
  onSelect?: (category: VerseCategory | null) => void;
}

export default function CategorySelector({
  selected,
  onToggle,
  singleSelect,
  selectedCategory,
  onSelect,
}: CategorySelectorProps) {
  const { theme } = useTheme();

  const handlePress = (cat: (typeof CATEGORIES)[0]) => {
    if (singleSelect) {
      onSelect?.(selectedCategory === cat.id ? null : cat.id);
    } else {
      onToggle(cat.id);
    }
  };

  const isSelected = (id: VerseCategory) => {
    if (singleSelect) return selectedCategory === id;
    return selected.includes(id);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORIES.map((cat) => {
        const active = isSelected(cat.id);
        return (
          <TouchableOpacity
            key={cat.id}
            onPress={() => handlePress(cat)}
            activeOpacity={0.7}
            style={[
              styles.chip,
              {
                backgroundColor: active ? cat.color + '20' : theme.colors.surface,
                borderColor: active ? cat.color : theme.colors.border,
              },
            ]}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text
              style={[
                styles.label,
                { color: active ? cat.color : theme.colors.textSecondary },
              ]}
            >
              {cat.id}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 8,
    paddingVertical: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  icon: {
    fontSize: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
