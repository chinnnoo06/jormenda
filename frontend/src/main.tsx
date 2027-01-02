import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { AppRouter } from './routes/AppRouter';
import { listenInstallPrompt } from './hooks/dashboard/useInstallApp';

listenInstallPrompt();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>,
);
