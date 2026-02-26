import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import MoodTrackerApp from './MoodTrackerApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <MoodTrackerApp basename="/" />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
