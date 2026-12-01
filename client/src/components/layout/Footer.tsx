import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import type { TabType } from '../../types';
import type { EducationStageKey } from '../education/EducationView';

interface FooterProps {
    onNavigate: (tab: TabType) => void;
    onSelectProgram: (stage: EducationStageKey) => void;
    onOpenModal: () => void;
}

export const Footer = ({ onNavigate, onSelectProgram, onOpenModal }: FooterProps) => {
    const handleNav = (tab: TabType) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onNavigate(tab);
    };

    return (
        <footer className="bg-school-navy text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
                    <div className="lg:col-span-4 space-y-4">
                        <div className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl select-none shadow-xs">
                            <img
                                src="/images/logos.png"
                                alt="Global School Dushanbe"
                                className="h-9 sm:h-10 w-auto object-contain"
                            />
                        </div>

                        <div className="space-y-1.5 max-w-sm">
                            <p className="text-sm font-bold text-white tracking-tight">
                                Образование, которому доверяют.
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed">
                                Частная школа и детский сад в Душанбе. Единая образовательная среда
                                от первых открытий до окончания школы — с вниманием к каждому
                                ребёнку, его интересам и будущему.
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
                            Навигация
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-300">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => handleNav('home')}
                                    className="hover:text-white transition-colors cursor-pointer"
                                >
                                    Главная страница
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => handleNav('about')}
                                    className="hover:text-white transition-colors cursor-pointer"
                                >
                                    О нас
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => handleNav('admissions')}
                                    className="hover:text-white transition-colors cursor-pointer"
                                >
                                    Поступление и гранты
                                </button>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>Школьная газета</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    Скоро
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>Рейтинг IELTS</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    Скоро
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 cursor-not-allowed select-none">
                                <span>Выборы президента</span>
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-full bg-white/10 text-school-ice">
                                    Скоро
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-school-ice mb-4">
                            Программы
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-300">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onSelectProgram('kindergarten')}
                                    className="hover:text-white transition-colors cursor-pointer text-left"
                                >
                                    Детский сад Global Kids · 2–6 лет
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onSelectProgram('primary')}
                                    className="hover:text-white transition-colors cursor-pointer text-left"
                                >
                                    Начальная школа · 1–4 классы
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onSelectProgram('middle')}
                                    className="hover:text-white transition-colors cursor-pointer text-left"
                                >
                                    Средняя школа · 5–8 классы
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onSelectProgram('high')}
                                    className="hover:text-white transition-colors cursor-pointer text-left"
                                >
                                    Профильные классы · 9–11 классы
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-school-ice mb-4">
                            Контакты
                        </h4>
                        <div className="space-y-2.5 text-xs text-slate-300">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-school-terracotta shrink-0 mt-0.5" />
                                <span>г. Душанбе, Республика Таджикистан</span>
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
                                <span>Пн – Сб: 08:00 – 17:00</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={onOpenModal}
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                            >
                                <span>ЗАПИСАТЬСЯ НА ВИЗИТ</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
                    <p>© {new Date().getFullYear()} Global School Dushanbe. Все права защищены.</p>
                    <div className="flex items-center gap-4">
                        <span>Лицензия Министерства образования РТ</span>
                        <span>Политика конфиденциальности</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
