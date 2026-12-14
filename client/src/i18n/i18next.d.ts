import 'i18next';
import type ru from './locales/ru.json';

// Подсказки и проверка ключей: t('header.nav.home') с опечаткой не скомпилируется.
declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'translation';
        resources: {
            translation: typeof ru;
        };
    }
}
