/// <reference types="vite/client" />

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module 'moodTracker/MoodTrackerApp' {
  const MoodTrackerApp: React.ComponentType<{ basename?: string }>;
  export default MoodTrackerApp;
}
