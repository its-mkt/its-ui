import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/index.scss';
import './docs.scss';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
