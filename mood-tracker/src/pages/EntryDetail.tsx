import { memo } from 'react';
import { useRouting } from '../context/RoutingContext';
import { useMoodStore } from '../hooks/useMoodStore';
import { moodEmoji, moodLabel } from '../utils/mood';
import styles from './EntryDetail.module.css';

export const EntryDetail = memo(function EntryDetail({ entryId }: { entryId: string }) {
  const { navigateTo } = useRouting();
  const { entries, deleteEntry } = useMoodStore();
  const entry = entries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <div className={styles.page}>
        <p className={styles.notFound}>Entry not found.</p>
        <button type="button" className={styles.backBtn} onClick={() => navigateTo('history')}>
          Back to History
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteEntry(entry.id);
    navigateTo('history');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigateTo('history')}
        >
          ← Back to History
        </button>
      </div>
      <article className={styles.card}>
        <div className={styles.moodRow}>
          <span className={styles.emoji}>{moodEmoji[entry.mood]}</span>
          <h1 className={styles.title}>{moodLabel[entry.mood]}</h1>
        </div>
        <time className={styles.date}>
          {new Date(entry.date).toLocaleDateString(undefined, {
            dateStyle: 'full',
            timeStyle: 'short',
          })}
        </time>
        <dl className={styles.meta}>
          <div>
            <dt>Energy</dt>
            <dd>{entry.energy}/10</dd>
          </div>
          <div>
            <dt>Anxiety</dt>
            <dd>{entry.anxiety}/10</dd>
          </div>
          <div>
            <dt>Sleep</dt>
            <dd>{entry.sleepHours} hours</dd>
          </div>
        </dl>
        {entry.note && (
          <section className={styles.noteSection}>
            <h2>Note</h2>
            <p>{entry.note}</p>
          </section>
        )}
        <div className={styles.actions}>
          <button type="button" className={styles.deleteBtn} onClick={handleDelete}>
            Delete entry
          </button>
        </div>
      </article>
    </div>
  );
});
