export const LANGUAGES = ['ru', 'tg', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'ru';

export const isLanguage = (value: unknown): value is Language =>
    LANGUAGES.includes(value as Language);

/**
 * С чего начинается адрес на каждом языке. В адресе пишем «tj», как привыкли люди,
 * но сам язык для браузера и Google — «tg»: это код таджикского, а «tj» — код страны.
 */
const PREFIXES: Record<Language, string> = { ru: '', tg: '/tj', en: '/en' };

export const languagePrefix = (language: Language) => PREFIXES[language];

/** Язык страницы определяет её адрес: /en/about → en, /about → ru. */
export const languageFromPath = (pathname: string): Language => {
    const prefix = `/${pathname.split('/')[1]}`;
    return LANGUAGES.find(language => PREFIXES[language] === prefix) ?? DEFAULT_LANGUAGE;
};

/** Адрес страницы на нужном языке: ('/about', 'en') → /en/about. */
export const localizedPath = (path: string, language: Language) =>
    path === '/' ? languagePrefix(language) || '/' : `${languagePrefix(language)}${path}`;
