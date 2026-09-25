import React from 'react';
import './index.css';
import App from './App';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';

const container = document.getElementById('app');
if (!container) {
  throw new Error('Root element #app not found in index.html');
}
const root = createRoot(container);
root.render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
