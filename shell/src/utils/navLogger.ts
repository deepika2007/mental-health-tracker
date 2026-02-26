/**
 * Shell-side navigation logging and route memory.
 * Uses same sessionStorage key as mood-tracker so URL connectivity is shared.
 */

const LOG_PREFIX = '[HealthHub Shell]';
const ROUTE_MEMORY_KEY = 'healthhub-last-mood-tracker-path';

export function logNav(from: string, to: string, context?: string) {
  const msg = context ? `${LOG_PREFIX} ${context} ${from} → ${to}` : `${LOG_PREFIX} ${from} → ${to}`;
  console.info(msg);
}

export function getLastMoodTrackerPath(): string | null {
  try {
    return sessionStorage.getItem(ROUTE_MEMORY_KEY);
  } catch {
    return null;
  }
}

export function getMoodTrackerEntryPath(): string {
  const last = getLastMoodTrackerPath();
  if (last && last.startsWith('/mood-tracker')) return last;
  return '/mood-tracker';
}
