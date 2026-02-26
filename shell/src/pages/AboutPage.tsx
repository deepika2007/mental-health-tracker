import { Link } from 'react-router-dom';
import styles from './AboutPage.module.css';

/**
 * Defines the project and routing for the microfrontend.
 * Single source of truth for architecture and route map.
 */
export function AboutPage() {
  return (
    <article className={styles.page}>
      <h1 className={styles.title}>About Health Hub</h1>
      <p className={styles.lead}>
        Health Hub is a microfrontend host that loads remote apps (e.g. Mood & Mental Health Tracker).
        This page documents the project and routing.
      </p>

      <section className={styles.section}>
        <h2>Project structure</h2>
        <ul>
          <li><strong>Shell (host)</strong> – This app. Owns the top-level layout, header, and the single Router.</li>
          <li><strong>Mood-tracker (remote)</strong> – AI Mood & Mental Health Tracker. Loaded at runtime via Module Federation.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Routing</h2>
        <p>There is one <code>BrowserRouter</code> (in the shell). All routes are defined against it.</p>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Path</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>/</code></td><td>Home</td></tr>
            <tr><td><code>/about</code></td><td>This page – project and routing</td></tr>
            <tr><td><code>/mood-tracker</code></td><td>Mood Tracker dashboard</td></tr>
            <tr><td><code>/mood-tracker/log</code></td><td>Log a new mood check-in</td></tr>
            <tr><td><code>/mood-tracker/history</code></td><td>List of past check-ins</td></tr>
            <tr><td><code>/mood-tracker/history/:id</code></td><td>Detail view for one entry (nested)</td></tr>
            <tr><td><code>/mood-tracker/insights</code></td><td>AI-style insights</td></tr>
            <tr><td><code>/mood-tracker/about</code></td><td>About the Mood Tracker app</td></tr>
          </tbody>
        </table>
      </section>

      <section className={styles.section}>
        <h2>How routing works</h2>
        <ul>
          <li><strong>Single Router</strong> – The shell does not nest a second router. The mood-tracker uses <code>useLocation()</code> and <code>useNavigate()</code> from the same router and derives its “subpath” from <code>pathname</code> and <code>basename</code> (<code>/mood-tracker</code> when in shell, <code>/</code> when standalone).</li>
          <li><strong>Route memory</strong> – The last visited mood-tracker path is stored in <code>sessionStorage</code> (<code>healthhub-last-mood-tracker-path</code>). “Mood & Mental Health” in the shell sends you back to that path.</li>
          <li><strong>Nested pages</strong> – Nested routes (e.g. <code>/mood-tracker/history/:id</code>) are handled inside the remote by parsing the subpath and rendering the right page (e.g. <code>EntryDetail</code>).</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Links</h2>
        <p>
          <Link to="/" className={styles.link}>Home</Link>
          {' · '}
          <Link to="/mood-tracker" className={styles.link}>Mood & Mental Health</Link>
        </p>
      </section>
    </article>
  );
}
