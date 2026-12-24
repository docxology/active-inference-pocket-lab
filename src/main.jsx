/**
 * @file main.jsx — Application Entry Point
 * @description Mounts the React app and imports global styles. The service
 * worker is registered by PwaStatus in production only.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
