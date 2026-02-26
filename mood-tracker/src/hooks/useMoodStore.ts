import { useState, useCallback } from 'react';
import type { MoodEntry } from '../types';

const STORAGE_KEY = 'mood-tracker-entries';

function loadEntries(): MoodEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveEntries(entries: MoodEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function useMoodStore() {
  const [entries, setEntries] = useState<MoodEntry[]>(loadEntries);

  const addEntry = useCallback(
    (entry: Omit<MoodEntry, 'id'>) => {
      const newEntry: MoodEntry = {
        ...entry,
        id: crypto.randomUUID(),
      };
      const next = [newEntry, ...entries];
      setEntries(next);
      saveEntries(next);
      return newEntry.id;
    },
    [entries]
  );

  const deleteEntry = useCallback((id: string) => {
    setEntries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      saveEntries(next);
      return next;
    });
  }, []);

  return { entries, addEntry, deleteEntry };
}
