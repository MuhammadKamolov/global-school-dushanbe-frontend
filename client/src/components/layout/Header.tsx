import { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, ShieldCheck, GraduationCap, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router';
import { FEATURES, WHATSAPP_URL } from '../../config';
import { useAuth } from '../../context/AuthContext';
import { currentLanguage } from '../../i18n';
import { LANGUAGES, localizedPath, type Language } from '../../i18n/language';
import { TAB_PATHS, normalizePath } from '../../routes';
import type { TabType } from '../../types';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { Logo } from './Logo';
import { LogoDna } from './LogoDna';

interface HeaderProps {
    onOpenModal: () => void;
}

type NavId = Exclude<TabType, 'student-portal' | 'admin-portal'>;

const NAV_ITEMS: { id: NavId; comingSoon?: boolean }[] = [
    { id: 'home' },
    { id: 'about' },
    { id: 'education' },
    { id: 'admissions' },
    { id: 'newspaper', comingSoon: true },
    { id: 'leaderboard', comingSoon: true },
    { id: 'elections', comingSoon: true },
];

// На кнопке Таджикистан подписан «TJ» (код страны), а код самого языка — «tg».
const LANGUAGE_LABELS: Record<Language, { flag: string; code: string }> = {
    ru: { flag: '🇷🇺', code: 'RU' },
    tg: { flag: '🇹🇯', code: 'TJ' },
    en: { flag: '🇬🇧', code: 'EN' },
};

export const Header = ({ onOpenModal }: HeaderProps) => {
    const auth = useAuth() as ReturnType<typeof useAuth> & {
        login?: (role: 'student' | 'admin') => void;
        openAuthModal?: () => void;
    };
    const { user, logout } = auth;
    const { t } = useTranslation();
    const lang = currentLanguage();
    const navigate = useNavigate();
    const path = normalizePath(useLocation().pathname);
    // У образования несколько адресов: /education/kindergarten, /education/primary…
    const isActiveTab = (id: NavId) =>
        id === 'education' ? path.startsWith('/education') : path === TAB_PATHS[id];

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
    const [langDropdownOpen, setLangDropdownOpen] = useState(false);

    // Открытое меню закрывает весь экран: страница под ним не должна прокручиваться.
    useEffect(() => {
        if (!mobileMenuOpen) return;

        const close = () => setMobileMenuOpen(false);
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        // 80rem — это порог `xl`, с которого меню показывается обычной строкой
        const desktop = window.matchMedia('(min-width: 80rem)');
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        desktop.addEventListener('change', close);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
            desktop.removeEventListener('change', close);
        };
    }, [mobileMenuOpen]);

    const handleNavClick = (tab: TabType) => {
        void navigate(TAB_PATHS[tab]);
        setMobileMenuOpen(false);
    };

    const handleRoleSwitch = (role: 'student' | 'admin') => {
        if (auth.login) {
            auth.login(role);
        } else if (auth.openAuthModal) {
            auth.openAuthModal();
        }
        setRoleDropdownOpen(false);
        setMobileMenuOpen(false);
        if (role === 'admin') {
            handleNavClick('admin-portal');
        }
    };

    return (
        <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <div className="flex items-center justify-start">
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="xl:hidden p-1.5 -ml-1.5 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
                        aria-label={mobileMenuOpen ? t('header.closeMenu') : t('header.openMenu')}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <div className="hidden xl:flex items-center gap-4 text-slate-500">
                        <a
                            href="https://www.instagram.com/global_school.tj/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="hover:text-school-navy transition-colors"
                        >
                            <svg
                                aria-hidden="true"
                                className="w-5 h-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                        </a>
                        <a
                            href="https://t.me/globalschooldushanbe"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Telegram"
                            className="hover:text-school-navy transition-colors"
                        >
                            <svg
                                aria-hidden="true"
                                className="w-5 h-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M22 2L11 13" />
                                <path d="M22 2L15 22l-4-9-9-4 20-7z" />
                            </svg>
                        </a>
                        {WHATSAPP_URL && (
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="hover:text-school-navy transition-colors"
                            >
                                <WhatsAppIcon className="w-5 h-5" />
                            </a>
                        )}
                        <a
                            href="https://www.facebook.com/globalschooltj"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className="hover:text-school-navy transition-colors"
                        >
                            <svg
                                aria-hidden="true"
                                className="w-5 h-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <Link
                    to={TAB_PATHS.home}
                    onClick={() => setMobileMenuOpen(false)}
                    className="relative flex items-center justify-center select-none"
                >
                    <Logo
                        alt="Global School — International School of Dushanbe"
                        className="logo-live h-8 sm:h-12 max-w-[155px] sm:max-w-none"
                    />
                    <LogoDna />
                </Link>

                <div className="flex items-center justify-end gap-1.5 sm:gap-3">
                    <button
                        type="button"
                        onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenModal();
                        }}
                        className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase rounded-full shadow-xs transition cursor-pointer whitespace-nowrap"
                    >
                        {t('header.apply')}
                    </button>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                            aria-label={t('header.language')}
                            aria-expanded={langDropdownOpen}
                            className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 hover:text-school-navy rounded-lg border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
                        >
                            <span>{LANGUAGE_LABELS[lang].code}</span>
                            <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400" />
                        </button>

                        {langDropdownOpen && (
                            <div
                                onMouseLeave={() => setLangDropdownOpen(false)}
                                className="absolute right-0 mt-1.5 w-24 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 text-xs font-semibold"
                            >
                                {LANGUAGES.map(l => (
                                    // Обычная ссылка, а не <Link>: у каждого языка своя готовая страница
                                    <a
                                        key={l}
                                        href={localizedPath(path, l)}
                                        hrefLang={l}
                                        lang={l}
                                        className={`block px-3 py-1.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                                            lang === l
                                                ? 'text-school-navy font-bold bg-slate-50'
                                                : 'text-slate-600'
                                        }`}
                                    >
                                        {LANGUAGE_LABELS[l].flag} {LANGUAGE_LABELS[l].code}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="hidden xl:block border-t border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-center gap-8">
                    <nav className="flex items-center gap-6">
                        {NAV_ITEMS.map(item => {
                            if (item.comingSoon) {
                                return (
                                    <span
                                        key={item.id}
                                        title={t('header.comingSoonHint')}
                                        className="inline-flex items-center gap-1.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400 cursor-not-allowed select-none whitespace-nowrap"
                                    >
                                        <span>{t(`header.nav.${item.id}`)}</span>
                                        <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-normal rounded-full bg-slate-100 text-slate-500 border border-slate-200/80">
                                            {t('common.soon')}
                                        </span>
                                    </span>
                                );
                            }

                            const isActive = isActiveTab(item.id);
                            return (
                                <Link
                                    key={item.id}
                                    to={TAB_PATHS[item.id]}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`relative py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                                        isActive
                                            ? 'text-school-navy font-bold'
                                            : 'text-slate-600 hover:text-school-navy'
                                    }`}
                                >
                                    {t(`header.nav.${item.id}`)}
                                    {isActive && (
                                        <span className="absolute bottom-1.5 left-0 right-0 h-0.5 bg-school-terracotta rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {FEATURES.cabinet && (
                        <>
                            <div className="h-4 w-px bg-slate-200" />

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                                    className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-school-navy px-2.5 py-1 rounded-lg hover:bg-slate-50 border border-slate-200/80 transition cursor-pointer"
                                >
                                    {user ? (
                                        <>
                                            <span className="w-5 h-5 rounded-full bg-school-navy text-white text-[10px] font-bold flex items-center justify-center">
                                                {user.name.charAt(0).toUpperCase()}
                                            </span>
                                            <span className="max-w-36 truncate">{user.name}</span>
                                            {user.grade && (
                                                <span className="text-[10px] text-slate-400 font-normal">
                                                    ({user.grade})
                                                </span>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <GraduationCap className="w-3.5 h-3.5 text-school-navy" />
                                            <span>{t('header.cabinet')}</span>
                                        </>
                                    )}
                                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                                </button>

                                {roleDropdownOpen && (
                                    <div
                                        onMouseLeave={() => setRoleDropdownOpen(false)}
                                        className="absolute right-0 mt-1.5 w-60 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 text-xs"
                                    >
                                        <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                            {t('header.demoMode')}
                                        </div>

                                        {user?.role === 'student' && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    handleNavClick('student-portal');
                                                    setRoleDropdownOpen(false);
                                                }}
                                                className="w-full text-left px-3 py-2 text-school-navy font-semibold hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                                            >
                                                <GraduationCap className="w-3.5 h-3.5" />
                                                <span>{t('header.studentProfile')}</span>
                                            </button>
                                        )}

                                        {user?.role === 'admin' && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    handleNavClick('admin-portal');
                                                    setRoleDropdownOpen(false);
                                                }}
                                                className="w-full text-left px-3 py-2 text-school-navy font-semibold hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                                            >
                                                <ShieldCheck className="w-3.5 h-3.5 text-school-terracotta" />
                                                <span>{t('header.adminPanel')}</span>
                                            </button>
                                        )}

                                        <div className="my-1 border-t border-slate-100" />

                                        <button
                                            type="button"
                                            onClick={() => handleRoleSwitch('student')}
                                            className="w-full text-left px-3 py-1.5 text-slate-600 hover:bg-slate-50 hover:text-school-navy cursor-pointer"
                                        >
                                            {t('header.loginAsStudent')}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleRoleSwitch('admin')}
                                            className="w-full text-left px-3 py-1.5 text-slate-600 hover:bg-slate-50 hover:text-school-navy cursor-pointer"
                                        >
                                            {t('header.loginAsAdmin')}
                                        </button>

                                        {user && (
                                            <>
                                                <div className="my-1 border-t border-slate-100" />
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        logout();
                                                        handleNavClick('home');
                                                        setRoleDropdownOpen(false);
                                                    }}
                                                    className="w-full text-left px-3 py-1.5 text-red-600 hover:bg-red-50 flex items-center gap-1.5 cursor-pointer"
                                                >
                                                    <LogOut className="w-3.5 h-3.5" />
                                                    <span>{t('header.logout')}</span>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {mobileMenuOpen && (
                <div
                    id="mobile-menu"
                    className="xl:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-40 bg-white border-t border-slate-200 overflow-y-auto overscroll-contain"
                >
                    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-5 space-y-4">
                        <nav className="flex flex-col space-y-1.5">
                            {NAV_ITEMS.map(item => {
                                if (item.comingSoon) {
                                    return (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 cursor-not-allowed select-none"
                                        >
                                            <span>{t(`header.nav.${item.id}`)}</span>
                                            <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-slate-200/70 text-slate-500">
                                                {t('common.soon')}
                                            </span>
                                        </div>
                                    );
                                }

                                return (
                                    <Link
                                        key={item.id}
                                        to={TAB_PATHS[item.id]}
                                        onClick={() => setMobileMenuOpen(false)}
                                        aria-current={isActiveTab(item.id) ? 'page' : undefined}
                                        className={`text-left px-4 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                                            isActiveTab(item.id)
                                                ? 'bg-school-navy text-white'
                                                : 'text-slate-700 hover:bg-slate-100'
                                        }`}
                                    >
                                        {t(`header.nav.${item.id}`)}
                                    </Link>
                                );
                            })}
                        </nav>

                        {FEATURES.cabinet && (
                            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                                <span className="text-[11px] font-semibold text-slate-400 px-1">
                                    {t('header.accountLabel')}
                                </span>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleRoleSwitch('student');
                                            handleNavClick('student-portal');
                                        }}
                                        className="px-3 py-2 text-xs font-semibold bg-slate-100 text-school-navy rounded-lg text-center cursor-pointer"
                                    >
                                        {t('header.studentCabinet')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleRoleSwitch('admin');
                                        }}
                                        className="px-3 py-2 text-xs font-semibold bg-school-ice/40 text-school-navy rounded-lg text-center cursor-pointer"
                                    >
                                        {t('header.adminShort')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};
