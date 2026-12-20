import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { DEVELOPER, WHATSAPP_URL } from '../../config';
import { STAGE_KEYS, TAB_PATHS, stagePath, type LinkState } from '../../routes';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { Logo } from './Logo';

interface FooterProps {
    onOpenModal: () => void;
}

export const Footer = ({ onOpenModal }: FooterProps) => {
    const { t } = useTranslation();

    return (
        <footer className="bg-school-navy text-white border-t border-white/10">
            {/* Весь футер поднимается одним блоком: колонки и нижняя строка вместе */}
            <div data-reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
                    <div className="lg:col-span-4 space-y-4">
                        <div className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl select-none shadow-xs">
                            <Logo
                                alt="Global School Dushanbe"
                                loading="lazy"
                                className="h-9 sm:h-10"
                            />
                        </div>

                        <div className="space-y-1.5 max-w-sm">
                            <p className="text-sm font-bold text-white tracking-tight">
                                {t('footer.tagline')}
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed">
                                {t('footer.about')}
                            </p>
                        </div>

                        <div className="pt-2 flex items-center gap-2.5 text-slate-300">
                            <a
                                href="https://www.instagram.com/global_school.tj/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-school-terracotta flex items-center justify-center transition-colors"
                            >
                                <svg
                                    aria-hidden="true"
                                    className="w-4 h-4"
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
                                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-school-terracotta flex items-center justify-center transition-colors"
                            >
                                <svg
                                    aria-hidden="true"
                                    className="w-4 h-4"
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
                                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-school-terracotta flex items-center justify-center transition-colors"
                                >
                                    <WhatsAppIcon />
                                </a>
                            )}
                            <a
                                href="https://www.facebook.com/globalschooltj"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-school-terracotta flex items-center justify-center transition-colors"
                            >
                                <svg
                                    aria-hidden="true"
                                    className="w-4 h-4"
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

                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-school-ice mb-4">
                            {t('footer.navTitle')}
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-300">
                            <li>
                                <Link
                                    to={TAB_PATHS.home}
                                    className="hover:text-white transition-colors"
                                >
                                    {t('footer.navHome')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={TAB_PATHS.about}
                                    className="hover:text-white transition-colors"
                                >
                                    {t('footer.navAbout')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={TAB_PATHS.admissions}
                                    className="hover:text-white transition-colors"
                                >
                                    {t('footer.navAdmissions')}
                                </Link>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>{t('footer.navNewspaper')}</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    {t('common.soon')}
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>{t('footer.navLeaderboard')}</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    {t('common.soon')}
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>{t('footer.navElections')}</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    {t('common.soon')}
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-school-ice mb-4">
                            {t('footer.programsTitle')}
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-300">
                            {STAGE_KEYS.map(key => (
                                <li key={key}>
                                    <Link
                                        to={stagePath(key)}
                                        state={{ scroll: 'programs' } satisfies LinkState}
                                        className="hover:text-white transition-colors"
                                    >
                                        {t(`programs.${key}.name`)} · {t(`programs.${key}.ages`)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-school-ice mb-4">
                            {t('footer.contactsTitle')}
                        </h4>
                        <div className="space-y-2.5 text-xs text-slate-300">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-school-terracotta shrink-0 mt-0.5" />
                                <span>{t('footer.address')}</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Phone className="w-4 h-4 text-school-terracotta shrink-0 mt-0.5" />
                                <div className="flex flex-col space-y-1">
                                    <a
                                        href="tel:+992917335000"
                                        className="hover:text-white transition-colors"
                                    >
                                        +992 917-33-50-00
                                    </a>
                                    <a
                                        href="tel:+992171351001"
                                        className="hover:text-white transition-colors"
                                    >
                                        +992 171-35-10-01
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-school-terracotta shrink-0" />
                                <a
                                    href="mailto:globalschoolandkids@gmail.com"
                                    className="hover:text-white transition-colors"
                                >
                                    globalschoolandkids@gmail.com
                                </a>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Clock className="w-4 h-4 text-school-terracotta shrink-0" />
                                <span>{t('footer.hours')}</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={onOpenModal}
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs font-bold uppercase rounded-full transition-colors cursor-pointer"
                            >
                                <span>{t('footer.visit')}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/*
                    Нижняя строка. Телефон: три короткие строки по центру.
                    Компьютер: слева права, по центру лицензия, справа автор сайта.
                */}
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col items-center gap-1.5 text-center text-[11px] leading-relaxed text-slate-400 lg:flex-row lg:justify-between lg:gap-6 lg:text-left">
                    {/* Год в готовом HTML — год сборки; после 31 декабря он разойдётся с годом в браузере */}
                    <p suppressHydrationWarning className="text-balance">
                        {t('footer.rights', { year: new Date().getFullYear() })}
                    </p>
                    <p>{t('footer.license')}</p>
                    <p>
                        {t('footer.madeBy')}{' '}
                        {DEVELOPER.url ? (
                            <a
                                href={DEVELOPER.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-slate-300 hover:text-white transition-colors"
                            >
                                {DEVELOPER.name}
                            </a>
                        ) : (
                            <span className="font-semibold text-slate-300">{DEVELOPER.name}</span>
                        )}
                    </p>
                </div>
            </div>
        </footer>
    );
};
