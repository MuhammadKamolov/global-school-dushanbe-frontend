import { SITE_URL } from './config';
import i18n from './i18n';
import { languageFromPath, localizedPath, type Language } from './i18n/language';
import { findPage, type PageId } from './routes';

export const pageUrl = (path: string, language: Language) =>
    SITE_URL + localizedPath(path, language);

export const pageMeta = (id: PageId, language: Language) => {
    const t = i18n.getFixedT(language);
    return {
        title: t(`meta.pages.${id}.title`),
        description: t(`meta.pages.${id}.description`),
    };
};

/**
 * Обновляет заголовок вкладки, описание и canonical при переходе по ссылке внутри сайта.
 * При первом открытии всё это уже есть в готовом HTML (см. entry-server.tsx).
 */
export const updateHead = (path: string) => {
    const language = languageFromPath(window.location.pathname);
    document.documentElement.lang = language;

    const page = findPage(path);
    if (!page) {
        document.title = i18n.t('notFound.metaTitle');
        return;
    }

    const { title, description } = pageMeta(page.id, language);
    document.title = title;
    document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', description);
    document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', pageUrl(page.path, language));
};
