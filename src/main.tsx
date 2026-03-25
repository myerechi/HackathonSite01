import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/router';
import { loadInitialData } from './data/loaders/loadInitialData';
import './styles/globals.css';

// Initialize data on app load
loadInitialData().catch(err => console.error('Failed to load initial data:', err));

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
