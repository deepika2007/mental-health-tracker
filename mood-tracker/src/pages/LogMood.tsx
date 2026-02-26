import { memo, useState } from 'react';
import { useRouting } from '../context/RoutingContext';
import { useMoodStore } from '../hooks/useMoodStore';
import { moodEmoji } from '../utils/mood';
import type { MoodValue } from '../types';
import styles from './LogMood.module.css';

const MOODS: MoodValue[] = [1, 2, 3, 4, 5];

export const LogMood = memo(function LogMood() {
  const { navigateTo } = useRouting();
  const { addEntry } = useMoodStore();
  const [mood, setMood] = useState<MoodValue | null>(null);
  const [energy, setEnergy] = useState(5);
  const [anxiety, setAnxiety] = useState(3);
  const [sleepHours, setSleepHours] = useState(7);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mood === null) return;
    addEntry({
      date: new Date().toISOString(),
      mood,
      energy,
      anxiety,
      sleepHours,
      note: note.trim() || undefined,
      tags: [],
    });
    setSaved(true);
    setTimeout(() => navigateTo(''), 1200);
  };

  if (saved) {
    return (
      <div className={styles.saved}>
        <span className={styles.savedEmoji}>✓</span>
        <p>Check-in saved. Take care.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Log your mood</h1>
      <p className={styles.subtitle}>How are you feeling right now?</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <fieldset className={styles.fieldset}>
          <label>Mood (1–5)</label>
          <div className={styles.moodRow}>
            {MOODS.map((m) => (
              <button
                key={m}
                type="button"
                className={mood === m ? styles.moodBtnActive : styles.moodBtn}
                onClick={() => setMood(m)}
                title={moodEmoji[m]}
              >
                {moodEmoji[m]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <label>Energy (1–10): {energy}</label>
          <input
            type="range"
            min={1}
            max={10}
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className={styles.slider}
          />
        </fieldset>

        <fieldset className={styles.fieldset}>
          <label>Anxiety (1–10): {anxiety}</label>
          <input
            type="range"
            min={1}
            max={10}
            value={anxiety}
            onChange={(e) => setAnxiety(Number(e.target.value))}
            className={styles.slider}
          />
        </fieldset>

        <fieldset className={styles.fieldset}>
          <label>Sleep (hours last night)</label>
          <input
            type="number"
            min={0}
            max={24}
            step={0.5}
            value={sleepHours}
            onChange={(e) => setSleepHours(Number(e.target.value) || 0)}
            className={styles.input}
          />
        </fieldset>

        <fieldset className={styles.fieldset}>
          <label>Note (optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What’s on your mind?"
            className={styles.textarea}
            rows={3}
          />
        </fieldset>

        <button type="submit" className={styles.submit} disabled={mood === null}>
          Save check-in
        </button>
      </form>
    </div>
  );
});
