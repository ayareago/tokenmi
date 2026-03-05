import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App }        from './App';
import { useStore }   from './store';
import './index.css';

// Expose store for dev tooling / screenshot scripts
if (typeof window !== 'undefined') {
  (window as Record<string, unknown>).__store = useStore;
}

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
