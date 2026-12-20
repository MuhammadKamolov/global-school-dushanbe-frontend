import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { TAB_PATHS } from '../../routes';

/*
 * Блок учителей: слева текст и кнопка, справа три карточки. Открытая карточка широкая,
 * с именем и должностью; две другие узкие. Навели или нажали на узкую — она раскрывается.
 * Здесь первые трое из списка; все остальные — на странице «О нас».
 *
 * Тексты (имя, должность, короткая подпись tag) лежат в переводах: about.faculty.
 */

/** Сколько учителей показываем на главной. */
const SHOWN = 3;

/**
 * Фотографии по порядку учителей в about.faculty, например '/images/teachers/vance.webp'.
 * Портрет вертикальный, примерно 3:4. Пока фотографий нет, показываем инициалы.
 */
const PHOTOS: (string | undefined)[] = [];

/** Фон карточки без фотографии: чередуем цвета школы. */
const PLACEHOLDERS = [
    'bg-school-ice text-school-navy',
    'bg-school-navy text-school-ice',
    'bg-slate-200 text-school-navy',
    'bg-school-navy-dark text-school-ice',
];

export const Teachers = () => {
    const { t } = useTranslation();
    const teachers = t('about.faculty', { returnObjects: true }).slice(0, SHOWN);
    const lines = t('teachers.lines', { returnObjects: true });

    const [active, setActive] = useState(0);

    return (
        <section aria-labelledby="teachers-title" className="bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid gap-10 lg:gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:items-center">
                <div data-reveal-group>
                    <span className="block text-xs font-bold tracking-widest text-school-terracotta uppercase">
                        {t('teachers.label')}
                    </span>
                    <h2
                        id="teachers-title"
                        // На большом экране размер зависит от ширины окна: самое длинное слово всегда влезает в колонку
                        className="mt-2 text-4xl sm:text-5xl lg:text-[clamp(2.5rem,4.3vw,3.5rem)] font-black text-school-navy tracking-tight leading-[1.02]"
                    >
                        {lines.map(line => (
                            <span key={line} className="block">
                                {line}
                            </span>
                        ))}
                    </h2>
                    <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                        {t('teachers.lead')}
                    </p>

                    <Link
                        to={TAB_PATHS.about}
                        className="group mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-school-navy hover:bg-school-navy-dark text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
                    >
                        {t('teachers.cta')}
                        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <ul data-reveal-group className="teacher-row h-[22rem] sm:h-[28rem] lg:h-[30rem]">
                    {teachers.map((teacher, index) => {
                        const isOpen = index === active;
                        const photo = PHOTOS[index];

                        return (
                            <li
                                key={teacher.name}
                                data-state={isOpen ? 'open' : 'closed'}
                                // Тень как у тёмных баннеров на остальных страницах
                                className="teacher-card shadow-xl"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActive(index)}
                                    onMouseEnter={() => setActive(index)}
                                    onFocus={() => setActive(index)}
                                    aria-pressed={isOpen}
                                    aria-label={`${teacher.name}, ${teacher.role}`}
                                    className={`absolute inset-0 w-full text-left cursor-pointer ${PLACEHOLDERS[index % PLACEHOLDERS.length]}`}
                                >
                                    {photo ? (
                                        <img
                                            src={photo}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="absolute inset-0 w-full h-full object-cover object-top"
                                        />
                                    ) : (
                                        <span
                                            aria-hidden="true"
                                            className="teacher-card-initials absolute inset-x-0 top-[18%] flex justify-center text-5xl sm:text-7xl font-black tracking-tight opacity-90"
                                        >
                                            {teacher.avatarText}
                                        </span>
                                    )}

                                    <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-school-navy-dark/90 to-transparent" />

                                    {/* Узкая карточка: короткая подпись снизу вверх */}
                                    <span className="teacher-card-tag absolute left-1/2 bottom-4 -translate-x-1/2 px-2 py-3 rounded-md bg-school-navy-dark/85 text-white text-sm sm:text-base font-bold [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                                        {teacher.tag}
                                    </span>

                                    {/* Раскрытая карточка: имя и должность. Ширина задана в CSS, чтобы текст не прыгал */}
                                    <span className="teacher-card-info absolute left-0 bottom-0 p-4 sm:p-6 text-white">
                                        <span className="block text-lg sm:text-2xl font-black tracking-tight leading-tight">
                                            {teacher.name}
                                        </span>
                                        <span className="block mt-1 text-xs sm:text-sm text-school-ice leading-snug">
                                            {teacher.role}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};
