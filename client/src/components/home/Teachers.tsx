import { useState } from 'react';
import { useTranslation } from 'react-i18next';

/*
 * Блок команды: слева текст, справа четыре карточки — директор и три учителя.
 * Открытая карточка широкая, с именем и должностью; остальные узкие.
 * Навели или нажали на узкую — она раскрывается.
 *
 * Тексты (имя, должность, короткая подпись tag) лежат в переводах: teachers.people.
 * Число карточек записано ещё и в index.css (.teacher-card-info): поменяли здесь — поменять там.
 */

/**
 * Фотографии по порядку людей в teachers.people. Портрет вертикальный, 3:4 (900×1200).
 * Человек стоит правее середины (лицо на 58% ширины): слева вверху место под логотип.
 * Поэтому фото прижато не к центру, а чуть правее (.teacher-card-photo в index.css) —
 * тогда в узкой карточке в полоску попадает лицо.
 * Синий фон с большим щитом и затемнение внизу уже есть в самой картинке,
 * а логотип в углу (щит, под ним GLOBAL и «— SCHOOL —») кладём поверх фото:
 * его место считается в CSS, поэтому он не обрезается и на телефоне.
 * Если фотографии нет (undefined), показываем инициалы.
 */
const PHOTOS: (string | undefined)[] = [
    '/images/teachers/director.webp',
    '/images/teachers/teacher-1.webp',
    '/images/teachers/teacher-2.webp',
    '/images/teachers/teacher-3.webp',
];

/** Фон карточки без фотографии: чередуем цвета школы. */
const PLACEHOLDERS = [
    'bg-school-ice text-school-navy',
    'bg-school-navy text-school-ice',
    'bg-slate-200 text-school-navy',
    'bg-school-navy-dark text-school-ice',
];

export const Teachers = () => {
    const { t } = useTranslation();
    const teachers = t('teachers.people', { returnObjects: true });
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
                </div>

                <ul data-reveal-group className="teacher-row h-[22rem] sm:h-[28rem] lg:h-[30rem]">
                    {teachers.map((teacher, index) => {
                        const isOpen = index === active;
                        const photo = PHOTOS[index];

                        return (
                            <li
                                // Список постоянный и не переставляется, поэтому ключ — номер
                                key={index}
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
                                        // Фото всегда одного размера и не растягивается вместе с карточкой:
                                        // карточка — это окошко, которое раздвигается над ним. Логотип лежит
                                        // на самом фото и открывается вместе с ним, без своей анимации
                                        <span className="teacher-card-photo">
                                            <img
                                                src={photo}
                                                width={900}
                                                height={1200}
                                                alt=""
                                                loading="lazy"
                                                decoding="async"
                                                className="block w-full h-full"
                                            />
                                            <img
                                                src="/images/logo-lockup-white.webp"
                                                width={600}
                                                height={560}
                                                alt=""
                                                loading="lazy"
                                                decoding="async"
                                                className="teacher-card-logo"
                                            />
                                        </span>
                                    ) : (
                                        <span
                                            aria-hidden="true"
                                            className="teacher-card-initials absolute inset-x-0 top-[18%] flex justify-center text-5xl sm:text-7xl font-black tracking-tight opacity-90"
                                        >
                                            {teacher.avatarText}
                                        </span>
                                    )}

                                    {/* Затемнение начинается ниже подбородка: лицо остаётся чистым */}
                                    <span className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-school-navy-dark/90 to-transparent" />

                                    {/* Узкая карточка: короткая подпись снизу вверх. Текст повёрнут, поэтому py — это отступы по бокам */}
                                    <span className="teacher-card-tag absolute left-1/2 bottom-4 -translate-x-1/2 px-2 py-2 sm:py-3 rounded-md bg-school-navy-dark/85 text-white text-xs sm:text-base font-bold [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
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
