import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import {
    BookOpen,
    Clock,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    Award,
    Globe,
    Palette,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { STAGE_KEYS, TAB_PATHS, stagePath, type LinkState } from '../../routes';
import { BannerGlow } from '../layout/BannerGlow';

export type EducationStageKey = 'kindergarten' | 'primary' | 'middle' | 'high' | 'cambridge';

interface EducationViewProps {
    onOpenModal: () => void;
    selectedStage: EducationStageKey;
}

// Тексты программ лежат в переводах (programs.*).

interface TabLine {
    left: number;
    width: number;
}

/**
 * Логотип ступени: стоит напротив её описания. У детского сада и Cambridge-классов свой знак,
 * у школьных ступеней — логотип школы. width и height — настоящий размер файла: браузер
 * заранее оставляет место. Логотип Cambridge заметно шире остальных, поэтому размер на
 * странице задан у каждого свой — так они выглядят одинаково весомо.
 */
interface StageLogo {
    src: string;
    alt: string;
    width: number;
    height: number;
    className: string;
}

const SCHOOL_LOGO: StageLogo = {
    src: '/images/logo-new.png',
    alt: 'Global School',
    width: 1000,
    height: 416,
    className: 'w-36 sm:w-44 lg:w-52',
};

const STAGE_LOGOS: Record<EducationStageKey, StageLogo> = {
    kindergarten: {
        // Широкий вариант, собранный из круглого логотипа сада: щит сверху, название в одну строку
        src: '/images/global-kids.webp',
        alt: 'Global Kids',
        width: 900,
        height: 420,
        className: 'w-36 sm:w-44 lg:w-52',
    },
    primary: SCHOOL_LOGO,
    middle: SCHOOL_LOGO,
    high: SCHOOL_LOGO,
    cambridge: {
        src: '/images/cambridge-logo.png',
        alt: 'Cambridge',
        width: 480,
        height: 81,
        className: 'w-40 sm:w-48 lg:w-56',
    },
};

/** Линия под вкладкой нарисована шириной 100px и растягивается через scaleX. */
const TAB_LINE_BASE = 100;
/** За сколько миллисекунд линия переезжает под другую вкладку. */
const TAB_MOVE_MS = 340;
/** Сколько места оставить сбоку от выбранной вкладки, чтобы выглядывала соседняя. */
const TAB_PEEK = 56;

export const EducationView = ({ onOpenModal, selectedStage }: EducationViewProps) => {
    const { t, i18n } = useTranslation();
    const currentProgram = t(`programs.${selectedStage}`, { returnObjects: true });
    const stageLogo = STAGE_LOGOS[selectedStage];

    // На телефоне вкладки — это текст с линией под выбранной, ряд листается вбок.
    // Линия одна на весь ряд и переезжает под новую вкладку. Ряд подвигается, только если
    // вкладка упёрлась в край экрана. Линию и ряд ведёт один и тот же счётчик кадров:
    // раньше у каждого была своя скорость, и линия на экране дёргалась туда-обратно.
    // Двигаем только сам ряд (scrollLeft), страница при этом стоит на месте.
    const tabsRef = useRef<HTMLDivElement>(null);
    const tabsInnerRef = useRef<HTMLDivElement>(null);
    const tabLineRef = useRef<HTMLSpanElement>(null);
    const lineAt = useRef<TabLine | null>(null); // где линия нарисована сейчас
    const lineGoal = useRef<TabLine | null>(null); // куда она едет
    const lineFrame = useRef(0);
    const rowTouched = useRef(false);
    const shownStage = useRef(selectedStage);

    const drawTabLine = useCallback((at: TabLine) => {
        const line = tabLineRef.current;
        if (!line) return;
        // Только transform: браузер двигает линию, не пересчитывая страницу
        line.style.transform = `translateX(${at.left}px) scaleX(${at.width / TAB_LINE_BASE})`;
        lineAt.current = at;
    }, []);

    const moveTabLine = useCallback(
        (tab: HTMLElement, smooth: boolean) => {
            const row = tabsRef.current;
            if (!row) return;
            const goal = { left: tab.offsetLeft, width: tab.offsetWidth };
            const same = lineGoal.current;
            if (smooth && same && same.left === goal.left && same.width === goal.width) return;
            lineGoal.current = goal;
            cancelAnimationFrame(lineFrame.current);

            // Куда подвинуть ряд: вкладка видна целиком, а сбоку выглядывает соседняя
            const rowBox = row.getBoundingClientRect();
            const tabBox = tab.getBoundingClientRect();
            const maxScroll = row.scrollWidth - row.clientWidth;
            const tabStart = row.scrollLeft + tabBox.left - rowBox.left;
            const scrollFrom = row.scrollLeft;
            // Целое число: браузер ставит прокрутку по целым пикселям
            const scrollGoal = Math.round(
                Math.max(
                    0,
                    Math.min(
                        maxScroll,
                        Math.max(
                            tabStart + tabBox.width + TAB_PEEK - rowBox.width,
                            Math.min(scrollFrom, tabStart - TAB_PEEK),
                        ),
                    ),
                ),
            );

            const from = lineAt.current;
            const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (!smooth || calm || !from) {
                drawTabLine(goal);
                row.scrollLeft = scrollGoal;
                return;
            }

            rowTouched.current = false;
            const start = performance.now();
            const step = (now: number) => {
                const progress = Math.min((now - start) / TAB_MOVE_MS, 1);
                const eased = 1 - (1 - progress) ** 3; // быстро трогается, мягко тормозит
                // Браузер округляет прокрутку до целого пикселя, а линия едет дробными шагами.
                // Эту разницу (меньше пикселя) добавляем линии, иначе она мелко дрожит на экране.
                let drift = 0;
                // Человек сам начал листать ряд — не спорим с его пальцем
                if (!rowTouched.current) {
                    const wanted = scrollFrom + (scrollGoal - scrollFrom) * eased;
                    row.scrollLeft = wanted;
                    drift = progress < 1 ? row.scrollLeft - wanted : 0;
                }
                drawTabLine({
                    left: from.left + (goal.left - from.left) * eased + drift,
                    width: from.width + (goal.width - from.width) * eased,
                });
                if (progress < 1) lineFrame.current = requestAnimationFrame(step);
            };
            lineFrame.current = requestAnimationFrame(step);
        },
        [drawTabLine],
    );

    const placeTabLine = useCallback(
        (smooth: boolean) => {
            const tab = tabsRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
            if (tab) moveTabLine(tab, smooth);
            // С этой минуты вкладку подчёркивает общая линия, а не её собственная (см. разметку)
            if (tab && tabsInnerRef.current) tabsInnerRef.current.dataset.line = 'on';
        },
        [moveTabLine],
    );

    useLayoutEffect(() => {
        // Плавно — только когда сменилась вкладка (в том числе кнопками «назад/вперёд»).
        // Первый показ и смена языка ставят линию сразу на место.
        placeTabLine(shownStage.current !== selectedStage);
        shownStage.current = selectedStage;
    }, [selectedStage, i18n.language, placeTabLine]);

    useEffect(() => {
        const row = tabsRef.current;
        const inner = tabsInnerRef.current;
        if (!row || !inner) return;

        const onTouch = () => {
            rowTouched.current = true;
        };
        row.addEventListener('touchstart', onTouch, { passive: true });
        row.addEventListener('wheel', onTouch, { passive: true });

        // Ширина вкладок меняется, когда догрузился шрифт или повернули телефон — ставим линию заново
        let width = inner.scrollWidth;
        const observer = new ResizeObserver(() => {
            if (inner.scrollWidth === width) return;
            width = inner.scrollWidth;
            placeTabLine(false);
        });
        observer.observe(inner);

        return () => {
            observer.disconnect();
            row.removeEventListener('touchstart', onTouch);
            row.removeEventListener('wheel', onTouch);
            cancelAnimationFrame(lineFrame.current);
        };
    }, [placeTabLine]);

    // У Cambridge-классов вместо распорядка дня — рассказ о том, как идёт обучение,
    // поэтому заголовки колонок и карточка записи у них свои (education.cambridge.*)
    const isCambridge = selectedStage === 'cambridge';
    const labels = isCambridge
        ? {
              badge: t('education.cambridge.badge'),
              subjects: t('education.cambridge.subjects'),
              schedule: t('education.cambridge.schedule'),
              outcomes: t('education.cambridge.outcomes'),
              introTitle: t('education.cambridge.introTitle'),
              introText: t('education.cambridge.introText'),
          }
        : {
              badge: t('education.ageCategory', { ages: currentProgram.ages }),
              subjects: t('education.subjects'),
              schedule: t('education.schedule'),
              outcomes: t('education.outcomes'),
              introTitle: t('education.introTitle'),
              introText: t('education.introText'),
          };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
                <section className="bg-school-navy text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
                    <BannerGlow />

                    <div className="rise-group relative z-10 max-w-3xl">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-school-ice text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-school-terracotta shrink-0" />
                            <span>{t('education.badge')}</span>
                        </span>

                        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                            {t('education.title')}
                        </h1>

                        <p className="mt-3.5 text-xs sm:text-base text-slate-300 leading-[1.45]">
                            {t('education.lead')}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={onOpenModal}
                                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider rounded-xl transition shadow-md cursor-pointer text-center sm:whitespace-nowrap"
                            >
                                <span>{t('education.cta')}</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                {/*
                    Вкладки ступеней всегда в один ряд.
                    Телефон и планшет: названия без рамок, под выбранным — линия, ряд листается вбок.
                    Компьютер: пять равных кнопок.
                */}
                <div
                    id="program-tabs"
                    ref={tabsRef}
                    className="mb-5 -mx-4 px-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:px-0 lg:overflow-visible"
                >
                    <div
                        ref={tabsInnerRef}
                        className="relative flex gap-6 w-max min-w-full border-b border-slate-200 lg:grid lg:grid-cols-5 lg:gap-2 lg:w-auto lg:border-0"
                    >
                        {STAGE_KEYS.map(key => {
                            const isActive = selectedStage === key;
                            // Пока линию не измерили (страница только пришла с сервера),
                            // выбранную вкладку подчёркивает её собственная линия
                            const ownLine =
                                'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-school-navy in-data-[line=on]:after:hidden lg:after:hidden';
                            return (
                                <Link
                                    key={key}
                                    to={stagePath(key)}
                                    state={{ scroll: 'keep' } satisfies LinkState}
                                    aria-current={isActive ? 'page' : undefined}
                                    onClick={event => {
                                        // Линия трогается в момент нажатия, не дожидаясь новой страницы.
                                        // С Cmd/Ctrl ссылка открывается в новой вкладке — тут ничего не двигаем
                                        const plain =
                                            event.button === 0 &&
                                            !event.metaKey &&
                                            !event.ctrlKey &&
                                            !event.shiftKey &&
                                            !event.altKey;
                                        if (plain) moveTabLine(event.currentTarget, true);
                                    }}
                                    className={`relative shrink-0 pt-2 pb-3 whitespace-nowrap transition-colors duration-300 lg:px-4 lg:py-2 lg:rounded-xl lg:border lg:text-center ${
                                        isActive
                                            ? `text-school-navy lg:bg-school-navy lg:border-school-navy lg:text-white lg:shadow-sm ${ownLine}`
                                            : 'text-slate-500 hover:text-school-navy lg:bg-white lg:text-slate-600 lg:border-slate-200 lg:hover:border-slate-300'
                                    }`}
                                >
                                    <span className="block text-sm font-bold lg:text-xs lg:tracking-wide">
                                        {t(`programs.${key}.name`)}
                                    </span>
                                    <span className="hidden lg:block text-[11px] font-semibold opacity-70">
                                        {t(`programs.${key}.ages`)}
                                    </span>
                                </Link>
                            );
                        })}
                        <span
                            ref={tabLineRef}
                            aria-hidden="true"
                            className="absolute -bottom-px left-0 h-0.5 w-[100px] origin-left bg-school-navy opacity-0 will-change-transform in-data-[line=on]:opacity-100 lg:hidden"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
                    {/*
                        Новый key — новый блок: при смене вкладки его части появляются заново,
                        тем же мягким подъёмом, что и блоки на остальных страницах (src/reveal.ts)
                    */}
                    <div key={selectedStage}>
                        <div
                            data-reveal
                            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100"
                        >
                            <div className="max-w-3xl">
                                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-school-ice/50 text-school-navy text-[10px] font-extrabold tracking-wider uppercase">
                                        {labels.badge}
                                    </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl font-black text-school-navy tracking-tight">
                                    {currentProgram.tagline}
                                </h2>
                                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {currentProgram.description}
                                </p>
                            </div>

                            {/* На большом экране логотип стоит справа от текста, на телефоне — над ним */}
                            <img
                                src={stageLogo.src}
                                width={stageLogo.width}
                                height={stageLogo.height}
                                alt={stageLogo.alt}
                                decoding="async"
                                className={`order-first lg:order-none shrink-0 h-auto ${stageLogo.className}`}
                            />
                        </div>

                        <div data-reveal-group className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div>
                                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-school-navy mb-2.5">
                                    <BookOpen className="w-3.5 h-3.5 text-school-terracotta" />
                                    <span>{labels.subjects}</span>
                                </div>
                                <ul className="space-y-1.5">
                                    {currentProgram.subjects.map(subject => (
                                        <li
                                            key={subject}
                                            className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-school-terracotta shrink-0" />
                                            <span>{subject}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Распорядок полного дня */}
                            <div>
                                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-school-navy mb-2.5">
                                    <Clock className="w-3.5 h-3.5 text-school-terracotta" />
                                    <span>{labels.schedule}</span>
                                </div>
                                <div className="space-y-2">
                                    {currentProgram.schedule.map(item => (
                                        <div
                                            key={item.time}
                                            className="border-l-2 border-school-navy/20 pl-3 py-0.5"
                                        >
                                            <div className="text-[11px] font-bold text-school-navy">
                                                {item.time}
                                            </div>
                                            <div className="text-xs text-slate-600 leading-snug">
                                                {item.activity}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-school-navy mb-2.5">
                                        <Sparkles className="w-3.5 h-3.5 text-school-terracotta" />
                                        <span>{labels.outcomes}</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {currentProgram.outcomes.map(outcome => (
                                            <li
                                                key={outcome}
                                                className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                                <span>{outcome}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    {isCambridge && (
                                        <p className="mt-3 text-[11px] text-slate-500 leading-snug">
                                            {t('education.cambridge.note')}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-bold text-school-navy">
                                            {labels.introTitle}
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            {labels.introText}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onOpenModal}
                                        className="px-3.5 py-2 bg-school-navy hover:bg-school-navy-dark text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer shrink-0"
                                    >
                                        {t('education.introCta')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="clubs-section" data-reveal-group className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <Globe className="w-5 h-5 text-school-terracotta mb-2.5" />
                        <h3 className="text-sm font-bold text-school-navy">{t('education.bilingualTitle')}</h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {t('education.bilingualText')}
                        </p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <Palette className="w-5 h-5 text-school-terracotta mb-2.5" />
                        <h3 className="text-sm font-bold text-school-navy">
                            {t('education.clubsTitle')}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {t('education.clubsText')}
                        </p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <Award className="w-5 h-5 text-school-terracotta mb-2.5" />
                        <h3 className="text-sm font-bold text-school-navy">
                            {t('education.grantsTitle')}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {t('education.grantsText')}
                        </p>
                        <Link
                            to={TAB_PATHS.admissions}
                            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-school-terracotta hover:underline"
                        >
                            <span>{t('education.grantsLink')}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EducationView;
