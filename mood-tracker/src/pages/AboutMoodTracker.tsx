import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useRouting } from '../context/RoutingContext';
import styles from './AboutMoodTracker.module.css';

/**
 * About the Mood Tracker app. Links to shell /about for full project & routing doc.
 */
export const AboutMoodTracker = memo(function AboutMoodTracker() {
  const { path } = useRouting();

  return (
    <article className={styles.page}>
      <h1 className={styles.title}>About Mood & Mental Health Tracker</h1>
      <p className={styles.lead}>
        This app lets you log mood, energy, anxiety, and sleep, and see simple pattern-based insights.
      </p>

      <section className={styles.section}>
        <h2>Pages</h2>
        <ul>
          <li><strong>Dashboard</strong> – Latest check-in and weekly average</li>
          <li><strong>Log mood</strong> – Add a new check-in (1–5 mood, energy, anxiety, sleep, note)</li>
          <li><strong>History</strong> – List of entries; click an entry for full detail</li>
          <li><strong>AI Insights</strong> – Tips and patterns from your data</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Project & routing</h2>
        <p>
          For the full description of the Health Hub project, microfrontend architecture, and routing
          (single router, basename, route memory, nested pages), see the main About page.
        </p>
        <a href="/about" className={styles.link}>
          Open project & routing (About) →
        </a>
      </section>

      <p className={styles.back}>
        <Link to={path('')} className={styles.link}>← Dashboard</Link>
      </p>
    </article>
  );
});
