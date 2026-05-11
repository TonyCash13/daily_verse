import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

interface DonateBadgeProps {
  size?: 'small' | 'medium';
}

export default function DonateBadge({ size = 'small' }: DonateBadgeProps) {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Donate')}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#D4A843', '#B8860B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.badge, size === 'medium' && { paddingHorizontal: 14, paddingVertical: 8 }]}
      >
        <Text style={styles.icon}>☕</Text>
        <Text style={styles.label}>Support</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
  },
  icon: {
    fontSize: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});
