import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage, languageFromPath, type Language } from './language';
import en from './locales/en.json';
import ru from './locales/ru.json';
import tg from './locales/tg.json';

void i18n.use(initReactI18next).init({
    // `satisfies` не даст собрать проект, если в переводе пропущен ключ из ru.json
    resources: {
        ru: { translation: ru },
        en: { translation: en satisfies typeof ru },
        tg: { translation: tg satisfies typeof ru },
    },
    // Во время сборки (src/entry-server.tsx) окна браузера нет, там язык выставляет render()
    lng: typeof window === 'undefined' ? DEFAULT_LANGUAGE : languageFromPath(window.location.pathname),
    fallbackLng: DEFAULT_LANGUAGE,
    // React сам экранирует текст, повторное экранирование испортит кавычки и «&»
    interpolation: { escapeValue: false },
    initAsync: false,
});

export const currentLanguage = (): Language =>
    isLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;

export default i18n;
