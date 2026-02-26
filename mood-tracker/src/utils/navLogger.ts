/**
 * Shared navigation logging and route memory.
 * Keeps shell and remote in sync via sessionStorage and console logs.
 */

const LOG_PREFIX = '[HealthHub]';
const ROUTE_MEMORY_KEY = 'healthhub-last-mood-tracker-path';

export function logNav(from: string, to: string, context?: string) {
  const msg = context ? `${LOG_PREFIX} ${context} ${from} → ${to}` : `${LOG_PREFIX} ${from} → ${to}`;
  console.info(msg);
}

export function logRemoteLoaded(name: string, path: string) {
  console.info(`${LOG_PREFIX} Remote loaded: ${name} at ${path}`);
}

export function saveMoodTrackerPath(path: string) {
  try {
    if (path.startsWith('/mood-tracker')) {
      sessionStorage.setItem(ROUTE_MEMORY_KEY, path);
    }
  } catch {
    // ignore
  }
}

export function getLastMoodTrackerPath(): string | null {
  try {
    return sessionStorage.getItem(ROUTE_MEMORY_KEY);
  } catch {
    return null;
  }
}

export function clearMoodTrackerPath() {
  try {
    sessionStorage.removeItem(ROUTE_MEMORY_KEY);
  } catch {
    // ignore
  }
}
