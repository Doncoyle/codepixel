import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/source-sans-3';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js').catch(() => {}));
  } else {
    // Remove any worker left over from the old version while developing.
    navigator.serviceWorker.getRegistrations().then((list) => list.forEach((r) => r.unregister()));
  }
}
