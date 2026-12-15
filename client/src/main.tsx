import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import { currentLanguage } from './i18n';
import { languagePrefix } from './i18n/language';
import { normalizePath } from './routes';
import App from './App';

const root = document.getElementById('root')!;

const app = (
    <StrictMode>
        <BrowserRouter basename={languagePrefix(currentLanguage()) || '/'}>
            <App />
        </BrowserRouter>
    </StrictMode>
);

// data-page ставит scripts/prerender.mjs. Если в файле лежит готовый HTML именно этой страницы,
// React его «оживляет». Иначе (npm run dev или 404.html) рисует страницу с нуля.
if (root.dataset.page === normalizePath(window.location.pathname)) {
    hydrateRoot(root, app);
} else {
    createRoot(root).render(app);
}
