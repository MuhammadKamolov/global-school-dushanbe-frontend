/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** Адрес Go API без слэша в конце. Пусто — запросы идут на тот же домен, что и сайт. */
    readonly VITE_API_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
