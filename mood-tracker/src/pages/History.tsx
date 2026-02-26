import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useRouting } from '../context/RoutingContext';
import { useMoodStore } from '../hooks/useMoodStore';
import { moodEmoji, moodLabel } from '../utils/mood';
import type { MoodEntry } from '../types';
import styles from './History.module.css';

const HistoryItem = memo(function HistoryItem({
  entry,
  detailPath,
  onDelete,
}: {
  entry: MoodEntry;
  detailPath: string;
  onDelete: (id: string) => void;
}) {
  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onDelete(entry.id);
    },
    [entry.id, onDelete]
  );
  return (
    <li className={styles.item}>
      <div className={styles.itemHeader}>
        <Link to={detailPath} className={styles.itemLink}>
          <span className={styles.emoji}>{moodEmoji[entry.mood]}</span>
          <span className={styles.moodLabel}>{moodLabel[entry.mood]}</span>
          <time className={styles.date}>
            {new Date(entry.date).toLocaleDateString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </time>
        </Link>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={handleDelete}
          aria-label="Delete entry"
        >
          ×
        </button>
      </div>
      <Link to={detailPath} className={styles.metaLink}>
        <div className={styles.meta}>
          Energy {entry.energy}/10 · Anxiety {entry.anxiety}/10 · Sleep {entry.sleepHours}h
        </div>
        {entry.note && <p className={styles.note}>{entry.note}</p>}
      </Link>
    </li>
  );
});

export const History = memo(function History() {
  const { path } = useRouting();
  const { entries, deleteEntry } = useMoodStore();

  if (entries.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No check-ins yet. Log your first mood to see history here.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>History</h1>
      <p className={styles.subtitle}>{entries.length} check-in(s) – click an entry for more info</p>
      <ul className={styles.list}>
        {entries.map((entry) => (
          <HistoryItem
            key={entry.id}
            entry={entry}
            detailPath={path(`history/${entry.id}`)}
            onDelete={deleteEntry}
          />
        ))}
      </ul>
    </div>
  );
});
