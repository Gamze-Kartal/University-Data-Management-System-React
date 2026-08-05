import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/design-tokens.css';
import './index.css';
import './styles/argon-utilities.css';
import './styles/layout-system.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
