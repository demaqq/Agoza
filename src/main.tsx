import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initialLanguage, loadLocale } from './i18n/locales';

// Fetch the visitor's language pack first (a no-op for English) so the first
// render is already in the right language.
loadLocale(initialLanguage()).finally(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
