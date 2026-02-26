import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { logNav, logRemoteLoaded, saveMoodTrackerPath } from '../utils/navLogger';

type RoutingContextValue = {
  basename: string;
  /** Current subpath (e.g. "" for dashboard, "log", "history", "insights") */
  subpath: string;
  /** Navigate to a path relative to basename (e.g. "log" -> basename + "/log") */
  navigateTo: (relativePath: string) => void;
  /** Build full path for links */
  path: (relativePath: string) => string;
};

const RoutingContext = createContext<RoutingContextValue | null>(null);

export function useRouting() {
  const ctx = useContext(RoutingContext);
  if (!ctx) throw new Error('useRouting must be used within MoodTrackerRoutingProvider');
  return ctx;
}

export function MoodTrackerRoutingProvider({
  basename,
  children,
}: {
  basename: string;
  children: React.ReactNode;
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const subpath = useMemo(() => {
    const pathname = location.pathname;
    const base = basename.replace(/\/$/, '');
    if (pathname === base || pathname === base + '/') return '';
    if (pathname.startsWith(base + '/')) return pathname.slice(base.length).replace(/^\//, '') || '';
    return '';
  }, [location.pathname, basename]);

  const path = useCallback(
    (relativePath: string) => {
      const r = relativePath.replace(/^\//, '');
      return r ? `${basename.replace(/\/$/, '')}/${r}` : basename.replace(/\/$/, '');
    },
    [basename]
  );

  const navigateTo = useCallback(
    (relativePath: string) => {
      const fullPath = path(relativePath);
      const from = location.pathname;
      logNav(from, fullPath, 'MoodTracker');
      saveMoodTrackerPath(fullPath);
      navigate(fullPath);
    },
    [navigate, path, location.pathname]
  );

  useEffect(() => {
    logRemoteLoaded('moodTracker', location.pathname);
  }, []);

  const value = useMemo<RoutingContextValue>(
    () => ({ basename, subpath, navigateTo, path }),
    [basename, subpath, navigateTo, path]
  );

  return <RoutingContext.Provider value={value}>{children}</RoutingContext.Provider>;
}
