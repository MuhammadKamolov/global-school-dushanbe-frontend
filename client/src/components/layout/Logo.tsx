interface LogoProps {
    alt: string;
    className: string;
    loading?: 'lazy';
}

/** width и height — настоящий размер файла: браузер заранее оставляет место, и шапка не прыгает. */
export const Logo = ({ alt, className, loading }: LogoProps) => (
    <img
        src="/images/logo.webp"
        width={880}
        height={145}
        alt={alt}
        loading={loading}
        className={`w-auto object-contain ${className}`}
    />
);
