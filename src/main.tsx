import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Polyfills for simple-peer
import { Buffer } from 'buffer';
(window as any).Buffer = Buffer;
(window as any).process = { env: {}, browser: true } as any;
(window as any).global = window;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
