/* eslint-disable react-refresh/only-export-components */
// Этот файл работает только во время сборки: scripts/prerender.mjs получает из него
// готовый HTML каждой страницы. В браузер он не попадает.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { CONTACTS, HERO_PHONE_MEDIA, SITE_URL } from './config';
import i18n from './i18n';
import {
    DEFAULT_LANGUAGE,
    LANGUAGES,
    languagePrefix,
    localizedPath,
    type Language,
} from './i18n/language';
import { ALIASES, PAGES, type PageId } from './routes';
import { pageMeta, pageUrl } from './seo';

export { ALIASES, DEFAULT_LANGUAGE, LANGUAGES, PAGES, SITE_URL, localizedPath, pageUrl };

const OG_LOCALES: Record<Language, string> = { ru: 'ru_RU', tg: 'tg_TJ', en: 'en_US' };
const NOINDEX = '<meta name="robots" content="noindex" />';

const escapeHtml = (text: string) =>
    text
        .replaceAll('&', '&amp;')
        .replaceAll('"', '&quot;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');

/** «Визитка» школы для поисковиков: https://schema.org/School */
const schoolJsonLd = (language: Language) => {
    const t = i18n.getFixedT(language);
    const data = {
        '@context': 'https://schema.org',
        '@type': 'School',
        '@id': `${SITE_URL}/#school`,
        name: 'Global School Dushanbe',
        alternateName: ['Global School', 'Global Kids'],
        description: t('meta.pages.home.description'),
        url: pageUrl('/', language),
        logo: `${SITE_URL}/images/logo-new.png`,
        image: `${SITE_URL}/images/hero-image-main.webp`,
        telephone: ['+992917335000', '+992171351001'],
        address: {
            '@type': 'PostalAddress',
            addressLocality: language === 'en' ? 'Dushanbe' : 'Душанбе',
            addressCountry: 'TJ',
        },
        sameAs: [
            'https://www.instagram.com/global_school.tj/',
            CONTACTS.telegramUrl,
            'https://www.facebook.com/globalschooltj',
        ],
    };
    // «<» экранируем, чтобы текст перевода не мог закрыть тег <script>
    return JSON.stringify(data).replaceAll('<', '\\u003c');
};

const renderApp = async (path: string, language: Language) => {
    await i18n.changeLanguage(language);
    return renderToString(
        <StrictMode>
            <StaticRouter
                basename={languagePrefix(language) || '/'}
                location={localizedPath(path, language)}
            >
                <App />
            </StaticRouter>
        </StrictMode>
    );
};

const renderHead = (id: PageId, path: string, language: Language, noindex: boolean) => {
    const { title, description } = pageMeta(id, language);
    const url = pageUrl(path, language);

    return [
        `<title>${escapeHtml(title)}</title>`,
        `<meta name="description" content="${escapeHtml(description)}" />`,
        noindex ? NOINDEX : '',
        `<link rel="canonical" href="${url}" />`,
        // Одна и та же страница на других языках
        ...LANGUAGES.map(l => `<link rel="alternate" hreflang="${l}" href="${pageUrl(path, l)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${pageUrl(path, DEFAULT_LANGUAGE)}" />`,
        // Карточка ссылки в Telegram, WhatsApp, Facebook
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="Global School Dushanbe" />',
        `<meta property="og:locale" content="${OG_LOCALES[language]}" />`,
        `<meta property="og:title" content="${escapeHtml(title)}" />`,
        `<meta property="og:description" content="${escapeHtml(description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${SITE_URL}/images/hero-image-main.webp" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        // Главное фото браузер начинает качать сразу, не дожидаясь React
        id === 'home'
            ? `<link rel="preload" as="image" href="/images/hero-image-phone.webp" media="${HERO_PHONE_MEDIA}" fetchpriority="high" />
    <link rel="preload" as="image" href="/images/hero-image-wide.webp" media="not all and ${HERO_PHONE_MEDIA}" fetchpriority="high" />`
            : '',
        `<script type="application/ld+json">${schoolJsonLd(language)}</script>`,
    ]
        .filter(Boolean)
        .join('\n    ');
};

export const renderPage = async (
    page: (typeof PAGES)[number],
    language: Language,
    noindex: boolean
) => ({
    head: renderHead(page.id, page.path, language, noindex),
    html: await renderApp(page.path, language),
});

export const renderNotFound = async () => ({
    head: `<title>${escapeHtml(i18n.getFixedT(DEFAULT_LANGUAGE)('notFound.metaTitle'))}</title>\n    ${NOINDEX}`,
    html: await renderApp('/404', DEFAULT_LANGUAGE),
});
