export type MoodValue = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodValue;
  energy: number;
  anxiety: number;
  sleepHours: number;
  note?: string;
  tags: string[];
}

export interface AIInsight {
  id: string;
  type: 'tip' | 'pattern' | 'encouragement';
  text: string;
  date: string;
}
