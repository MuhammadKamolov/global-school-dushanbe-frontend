import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';
import tg from './locales/tg.json';

export const LANGUAGES = ['ru', 'tg', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'ru';
const STORAGE_KEY = 'lang';

const isLanguage = (value: unknown): value is Language =>
    LANGUAGES.includes(value as Language);

// localStorage бросает ошибку в приватном режиме некоторых браузеров,
// поэтому каждое обращение к нему завёрнуто в try.
const readStoredLanguage = (): Language => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
    } catch {
        return DEFAULT_LANGUAGE;
    }
};

const applyLanguage = (language: string) => {
    document.documentElement.lang = language;
    document.title = i18n.t('meta.title');
    try {
        localStorage.setItem(STORAGE_KEY, language);
    } catch {
        // язык просто не запомнится до следующего визита
    }
};

void i18n.use(initReactI18next).init({
    // `satisfies` не даст собрать проект, если в переводе пропущен ключ из ru.json
    resources: {
        ru: { translation: ru },
        en: { translation: en satisfies typeof ru },
        tg: { translation: tg satisfies typeof ru },
    },
    lng: readStoredLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    // React сам экранирует текст, повторное экранирование испортит кавычки и «&»
    interpolation: { escapeValue: false },
    initAsync: false,
});

i18n.on('languageChanged', applyLanguage);
applyLanguage(i18n.language);

export const currentLanguage = (): Language =>
    isLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;

export default i18n;
