import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useRouting } from '../context/RoutingContext';
import styles from './MoodTrackerLayout.module.css';

const NAV_ITEMS: { to: string; label: string }[] = [
  { to: '', label: 'Dashboard' },
  { to: 'log', label: 'Log mood' },
  { to: 'history', label: 'History' },
  { to: 'insights', label: 'AI Insights' },
  { to: 'about', label: 'About' },
];

function NavItem({ to, label }: { to: string; label: string }) {
  const { path, subpath } = useRouting();
  const href = path(to);
  const isActive =
    (to === '' && subpath === '') ||
    (to !== '' && (subpath === to || (to === 'history' && subpath.startsWith('history/'))));
  return (
    <Link
      to={href}
      className={isActive ? styles.linkActive : styles.link}
    >
      {label}
    </Link>
  );
}

const MemoizedNavItem = memo(NavItem);

export const MoodTrackerLayout = memo(function MoodTrackerLayout({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <MemoizedNavItem key={item.to || 'index'} to={item.to} label={item.label} />
        ))}
      </nav>
      <div className={styles.content}>{children}</div>
    </div>
  );
});
