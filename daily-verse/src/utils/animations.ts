import { Animated } from 'react-native';

export function createFadeInAnimation(
  value: Animated.Value,
  duration: number = 600
): Animated.CompositeAnimation {
  return Animated.timing(value, {
    toValue: 1,
    duration,
    useNativeDriver: true,
  });
}

export function createSlideUpAnimation(
  value: Animated.Value,
  duration: number = 500
): Animated.CompositeAnimation {
  return Animated.timing(value, {
    toValue: 0,
    duration,
    useNativeDriver: true,
  });
}

export function createScaleInAnimation(
  value: Animated.Value,
  duration: number = 400
): Animated.CompositeAnimation {
  return Animated.spring(value, {
    toValue: 1,
    friction: 8,
    tension: 40,
    useNativeDriver: true,
  });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  if (hour < 21) return 'evening';
  return 'night';
}

export function formatTime(hour: number, minute: number): string {
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h = hour % 12 || 12;
  return `${h}:${minute.toString().padStart(2, '0')} ${ampm}`;
}
