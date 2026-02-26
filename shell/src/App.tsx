import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { getMoodTrackerEntryPath, logNav } from './utils/navLogger';
import { AboutPage } from './pages/AboutPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import './App.css';

const MoodTrackerApp = lazy(() => import('moodTracker/MoodTrackerApp'));

function ShellNav() {
  const moodTrackerTo = getMoodTrackerEntryPath();
  return (
    <>
      <NavLink
        to="/"
        className={({ isActive }: { isActive: boolean }) => `shell-nav-link ${isActive ? 'active' : ''}`}
        end
      >
        Home
      </NavLink>
      <NavLink
        to={moodTrackerTo}
        className={({ isActive }: { isActive: boolean }) => `shell-nav-link ${isActive ? 'active' : ''}`}
      >
        Mood & Mental Health
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }: { isActive: boolean }) => `shell-nav-link ${isActive ? 'active' : ''}`}
      >
        About
      </NavLink>
    </>
  );
}

function NavLogger() {
  const location = useLocation();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const to = location.pathname;
    if (prevPathRef.current === null) {
      prevPathRef.current = to;
      return;
    }
    const from = prevPathRef.current;
    if (from !== to) {
      logNav(from, to, 'Shell');
      prevPathRef.current = to;
    }
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <NavLogger />
      <div className="shell">
        <header className="shell-header">
          <h1 className="shell-logo">Health Hub</h1>
          <nav className="shell-nav">
            <ShellNav />
          </nav>
        </header>
        <main className="shell-main">
          <ErrorBoundary>
            <Suspense fallback={<div className="shell-loading">Loading...</div>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/mood-tracker/*" element={<MoodTrackerApp />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </BrowserRouter>
  );
}

function HomePage() {
  const moodTrackerTo = getMoodTrackerEntryPath();
  return (
    <div className="shell-home">
      <h2>Welcome to Health Hub</h2>
      <p>Your central place for wellness apps.</p>
      <NavLink to={moodTrackerTo} className="shell-cta">
        Open Mood & Mental Health Tracker →
      </NavLink>
    </div>
  );
}

export default App;
