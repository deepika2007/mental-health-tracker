import { memo } from 'react';
import { useRouting } from './context/RoutingContext';
import { AboutMoodTracker } from './pages/AboutMoodTracker';
import { Dashboard } from './pages/Dashboard';
import { EntryDetail } from './pages/EntryDetail';
import { History } from './pages/History';
import { Insights } from './pages/Insights';
import { LogMood } from './pages/LogMood';

/**
 * Renders the current page based on URL subpath.
 * Supports nested routes: history/:id, and about.
 */
export const MoodTrackerPage = memo(function MoodTrackerPage() {
  const { subpath } = useRouting();

  if (subpath.startsWith('history/')) {
    const entryId = subpath.slice('history/'.length).split('/')[0];
    return <EntryDetail entryId={entryId} />;
  }

  switch (subpath) {
    case 'log':
      return <LogMood />;
    case 'history':
      return <History />;
    case 'insights':
      return <Insights />;
    case 'about':
      return <AboutMoodTracker />;
    case '':
    default:
      return <Dashboard />;
  }
});
