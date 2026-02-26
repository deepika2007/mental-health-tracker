import type { MoodValue } from '../types';

export const moodLabel: Record<MoodValue, string> = {
  1: 'Very low',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'Great',
};

export const moodEmoji: Record<MoodValue, string> = {
  1: '😔',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '😊',
};
