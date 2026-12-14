/** Адрес Go API. Пустая строка означает «тот же домен, что и сайт». */
export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

interface Contacts {
    telegramUrl: string;
    /** Номер школы в WhatsApp: только цифры с кодом страны. Пусто — кнопка не показывается. */
    whatsappNumber: string;
}

export const CONTACTS: Contacts = {
    telegramUrl: 'https://t.me/globalschooldushanbe',
    whatsappNumber: '',
};

interface Features {
    /** Личный кабинет ученика и админ-панель. Сейчас это демо с выдуманными данными. */
    cabinet: boolean;
}

/** Разделы, которые ещё не готовы. Включаются одной строкой, когда появится бэкенд. */
export const FEATURES: Features = {
    cabinet: false,
};
