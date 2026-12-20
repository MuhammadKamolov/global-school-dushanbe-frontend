/** Адрес Go API. Пустая строка означает «тот же домен, что и сайт». */
export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

interface Contacts {
    telegramUrl: string;
    /** Номер школы в WhatsApp: только цифры с кодом страны. Пусто — ссылки не показываются. */
    whatsappNumber: string;
}

export const CONTACTS: Contacts = {
    telegramUrl: 'https://t.me/globalschooldushanbe',
    whatsappNumber: '992917335000',
};

/** Ссылка, которая открывает чат со школой в WhatsApp. */
export const WHATSAPP_URL = CONTACTS.whatsappNumber && `https://wa.me/${CONTACTS.whatsappNumber}`;

interface Developer {
    name: string;
    /** Ссылка на профиль автора сайта (LinkedIn, GitHub или портфолио). Пусто — имя показывается без ссылки. */
    url: string;
}

/** Кто сделал сайт: подпись в самом низу подвала. */
export const DEVELOPER: Developer = {
    name: 'Muhammad Kamolov',
    url: 'https://www.linkedin.com/in/muhammad-kamolov/',
};

/** Адрес сайта для Google, sitemap.xml и карточек в соцсетях. Купят другой домен — менять здесь. */
export const SITE_URL = 'https://globalschool.tj';

/** На каких экранах главное фото берётся из лёгкой телефонной версии. */
export const HERO_PHONE_MEDIA = '(max-width: 480px)';

interface Features {
    /** Личный кабинет ученика и админ-панель. Сейчас это демо с выдуманными данными. */
    cabinet: boolean;
    /** Газета, рейтинг IELTS и выборы. В меню пока помечены «Скоро». */
    community: boolean;
}

/** Разделы, которые ещё не готовы. Включаются одной строкой, когда появится бэкенд. */
export const FEATURES: Features = {
    cabinet: false,
    community: false,
};
