/** Светлое пятно в правом верхнем углу тёмной карточки. Одно на все страницы, чтобы фон совпадал. */
export const BannerGlow = () => (
    <div
        aria-hidden="true"
        className="banner-glow absolute -top-52 -right-52 w-160 h-160 pointer-events-none"
    />
);
