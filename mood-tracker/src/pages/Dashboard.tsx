import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useRouting } from '../context/RoutingContext';
import { useMoodStore } from '../hooks/useMoodStore';
import { moodLabel, moodEmoji } from '../utils/mood';
import styles from './Dashboard.module.css';

export const Dashboard = memo(function Dashboard() {
  const { path } = useRouting();
  const { entries } = useMoodStore();
  const latest = entries[0];
  const weekEntries = entries.slice(0, 7);
  const avgMood =
    weekEntries.length > 0
      ? weekEntries.reduce((s, e) => s + e.mood, 0) / weekEntries.length
      : null;

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Mood & Mental Health</h1>
      <p className={styles.subtitle}>Track how you feel and get AI-powered insights.</p>

      <div className={styles.actions}>
        <Link to={path('log')} className={styles.primaryButton}>
          Log today’s mood
        </Link>
      </div>

      <div className={styles.cards}>
        {latest && (
          <section className={styles.card}>
            <h2>Latest check-in</h2>
            <div className={styles.latestMood}>
              <span className={styles.emoji}>{moodEmoji[latest.mood]}</span>
              <span>{moodLabel[latest.mood]}</span>
            </div>
            <p className={styles.meta}>
              {new Date(latest.date).toLocaleDateString(undefined, {
                dateStyle: 'medium',
              })}
            </p>
            {latest.note && <p className={styles.note}>{latest.note}</p>}
          </section>
        )}

        {avgMood !== null && (
          <section className={styles.card}>
            <h2>This week</h2>
            <p className={styles.avgMood}>
              <span className={styles.emoji}>{moodEmoji[Math.round(avgMood) as 1 | 2 | 3 | 4 | 5]}</span>
              Average mood: {avgMood.toFixed(1)}/5
            </p>
            <p className={styles.meta}>{weekEntries.length} entries</p>
          </section>
        )}

        {!latest && (
          <section className={styles.card}>
            <h2>Get started</h2>
            <p>Log your first mood check-in to see your dashboard and AI insights.</p>
            <Link to={path('log')} className={styles.secondaryButton}>
              Log mood
            </Link>
          </section>
        )}
      </div>
    </div>
  );
});
