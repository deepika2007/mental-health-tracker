import { MoodTrackerRoutingProvider } from './context/RoutingContext';
import { MoodTrackerLayout } from './layout/MoodTrackerLayout';
import { MoodTrackerPage } from './MoodTrackerPage';
import './styles/global.css';

const DEFAULT_BASENAME = '/mood-tracker';

export default function MoodTrackerApp({ basename = DEFAULT_BASENAME }: { basename?: string }) {
  const normalizedBasename = basename.replace(/\/$/, '') || '/';

  return (
    <div className="mood-tracker">
      <MoodTrackerRoutingProvider basename={normalizedBasename}>
        <MoodTrackerLayout>
          <MoodTrackerPage />
        </MoodTrackerLayout>
      </MoodTrackerRoutingProvider>
    </div>
  );
}
