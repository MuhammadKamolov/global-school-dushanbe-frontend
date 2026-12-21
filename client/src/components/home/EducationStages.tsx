import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { EducationStageKey } from '../education/EducationView';
import { STAGE_KEYS, stagePath, type LinkState } from '../../routes';

/*
 * Ступени образования: карусель из пяти карточек. Средняя стоит впереди, соседние меньше
 * и бледнее. Нажали на боковую карточку или точку — она выезжает в центр.
 * Карусель идёт по кругу: за последней карточкой снова первая.
 * Если карусель не трогают, она листается сама (см. AUTO_IDLE ниже).
 * Карточка в центре — обычная ссылка на программу.
 *
 * Тексты ступеней лежат в переводах (programs.*). Карточка — это короткое превью,
 * всё подробное — на странице образования, во вкладке ступени.
 */

/** Фотографии ступеней. Если фотографии нет, вместо неё рисунок сети со стены школы (StageArt). */
const IMAGES: Partial<Record<EducationStageKey, string>> = {
    kindergarten: '/images/kindergarden.webp',
    primary: '/images/primary.webp',
    middle: '/images/middle.webp',
    high: '/images/high.webp',
};

const CARDS = STAGE_KEYS;

/**
 * Вид карточки по расстоянию от центра: сдвиг (в ширинах карточки), размер, дымка.
 * Размеры сняты с примера: соседняя карточка — 0.87 от средней, крайняя — 0.76.
 */
const LOOKS = [
    { x: 0, s: 1, veil: 0 },
    { x: 0.98, s: 0.87, veil: 0.4 },
    { x: 1.84, s: 0.76, veil: 0.7 },
];

/**
 * Точки под каруселью. Ряд точек сдвигается вместе с карточками, а «пирамидка» стоит
 * на месте: точка в середине всегда большая и тёмная, соседние меньше и бледнее,
 * крайние ещё меньше. Размер и прозрачность точки зависят только от её места в ряду.
 */
const DOT_LOOKS = [
    { s: 1, o: 1 },
    { s: 0.67, o: 0.5 },
    { s: 0.5, o: 0.2 },
];

/** На сколько шагов карточка стоит от центра, если идти по кругу коротким путём: от -2 до 2. */
const around = (index: number, center: number) => {
    const half = Math.floor(CARDS.length / 2);
    return ((((index - center + half) % CARDS.length) + CARDS.length) % CARDS.length) - half;
};

/** Номер карточки по кругу: после последней снова первая. */
const wrap = (index: number) => ((index % CARDS.length) + CARDS.length) % CARDS.length;

/** Пролистать пальцем: на сколько пикселей нужно провести. */
const SWIPE = 40;

/**
 * Нажали на карточку через одну — карусель проходит туда в два шага, через соседнюю.
 * Это пауза между шагами: второй шаг начинается, когда первый ещё не закончился,
 * поэтому движение идёт без остановки. Столько же длится проявление карточки,
 * перешедшей на другой край (stage-jump в index.css).
 */
const STEP_GAP = 300;

/**
 * Автопрокрутка. Карусель не трогали AUTO_IDLE миллисекунд — она начинает листаться сама,
 * по одной карточке раз в AUTO_STEP. Любое действие человека (нажатие, свайп, стрелки)
 * останавливает её, и отсчёт идёт заново.
 */
const AUTO_IDLE = 8000;
const AUTO_STEP = 4000;

/** Рисунок вместо фотографии: сеть из кружков и линий, как на стене школы. */
const StageArt = () => (
    <svg
        viewBox="0 0 304 192"
        // slice — рисунок заполняет всю шапку карточки без пустых полос, как background-size: cover
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        aria-hidden="true"
    >
        <rect width="304" height="192" fill="var(--color-school-navy)" />
        <g strokeWidth="3" strokeLinecap="round">
            <path d="M34 62 122 50M34 62 96 112M122 50 196 86M96 112 150 100M150 100 196 86M196 86 236 64M236 64 280 54M196 86 212 136M40 150 118 152M212 136 262 128M236 64 258 96" stroke="var(--color-school-ice)" strokeOpacity="0.55" />
            <path d="M40 150 96 112M96 112 122 50M118 152 170 142M150 100 118 152M170 142 212 136M196 86 258 96M258 96 280 54M258 96 262 128" stroke="#fff" />
        </g>
        <circle cx="34" cy="62" r="17" fill="var(--color-school-ice)" />
        <circle cx="96" cy="112" r="12" fill="#fff" />
        <circle cx="122" cy="50" r="10" fill="var(--color-school-ice)" />
        <circle cx="40" cy="150" r="12" fill="var(--color-school-terracotta)" />
        <circle cx="118" cy="152" r="14" fill="var(--color-school-ice)" />
        <circle cx="150" cy="100" r="8" fill="var(--color-school-terracotta)" />
        <circle cx="170" cy="142" r="9" fill="var(--color-school-ice)" />
        <circle cx="196" cy="86" r="7" fill="var(--color-school-terracotta)" />
        <circle cx="212" cy="136" r="7" fill="#fff" />
        <circle cx="236" cy="64" r="9" fill="var(--color-school-ice)" />
        <circle cx="258" cy="96" r="9" fill="var(--color-school-terracotta)" />
        <circle cx="262" cy="128" r="7" fill="var(--color-school-ice)" />
        <circle cx="280" cy="54" r="6" fill="#fff" />
    </svg>
);

export const EducationStages = () => {
    const { t } = useTranslation();
    // В начале в центре средняя карточка. from — какая была в центре до этого:
    // по ней видно, какая карточка только что перешла с одного края на другой
    const [{ active, from }, setPosition] = useState({ active: 2, from: 2 });
    const touchX = useRef<number | null>(null);
    const stepTimer = useRef<number | undefined>(undefined);

    // Идём к нужной карточке по одной, коротким путём по кругу
    const walk = (target: number, current: number) => {
        const left = around(target, current);
        if (left === 0) return;
        const next = wrap(current + Math.sign(left));
        setPosition({ active: next, from: current });
        if (next !== target) {
            stepTimer.current = window.setTimeout(() => walk(target, next), STEP_GAP);
        }
    };

    const go = (index: number) => {
        // Новое нажатие отменяет недоделанный путь: идём уже к новой карточке
        window.clearTimeout(stepTimer.current);
        walk(wrap(index), active);
    };

    useEffect(() => () => window.clearTimeout(stepTimer.current), []);

    // Автопрокрутка. Вся живёт здесь: таймер и то, что его останавливает
    const carouselRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const box = carouselRef.current;
        if (!box) return;

        // Человек попросил в настройках поменьше движения — сами не листаем
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
        let timer: number | undefined;
        let inView = false;
        let hovered = false;
        let focused = false;

        const restart = (delay: number) => {
            window.clearTimeout(timer);
            // Не листаем, когда карусель не на экране, вкладка свёрнута, на карусели стоит
            // мышь (человек читает или целится в карточку) или по ней ходят с клавиатуры
            if (!inView || hovered || focused || document.hidden || calm.matches) return;
            timer = window.setTimeout(() => {
                setPosition(prev => ({ active: wrap(prev.active + 1), from: prev.active }));
                restart(AUTO_STEP);
            }, delay);
        };
        const wait = () => restart(AUTO_IDLE);

        const onPointerEnter = (event: PointerEvent) => {
            // Только мышь: у пальца «наведения» нет, после касания карусель осталась бы на паузе
            if (event.pointerType !== 'mouse') return;
            hovered = true;
            wait();
        };
        const onPointerLeave = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;
            hovered = false;
            wait();
        };
        const onFocusIn = (event: FocusEvent) => {
            // :focus-visible — фокус с клавиатуры. Нажатие мышью тоже ставит фокус, но паузой не считается
            focused = event.target instanceof Element && event.target.matches(':focus-visible');
            wait();
        };
        const onFocusOut = () => {
            focused = false;
            wait();
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
                wait();
            },
            { threshold: 0.4 },
        );
        observer.observe(box);

        const touches = ['click', 'keydown', 'touchstart', 'touchend'] as const;
        touches.forEach(name => box.addEventListener(name, wait, { passive: true }));
        box.addEventListener('pointerenter', onPointerEnter);
        box.addEventListener('pointerleave', onPointerLeave);
        box.addEventListener('focusin', onFocusIn);
        box.addEventListener('focusout', onFocusOut);
        document.addEventListener('visibilitychange', wait);
        calm.addEventListener('change', wait);

        return () => {
            window.clearTimeout(timer);
            observer.disconnect();
            touches.forEach(name => box.removeEventListener(name, wait));
            box.removeEventListener('pointerenter', onPointerEnter);
            box.removeEventListener('pointerleave', onPointerLeave);
            box.removeEventListener('focusin', onFocusIn);
            box.removeEventListener('focusout', onFocusOut);
            document.removeEventListener('visibilitychange', wait);
            calm.removeEventListener('change', wait);
        };
    }, []);

    // У Cambridge-классов описание длинное, поэтому для карточки у них свой короткий текст
    const summary = (id: EducationStageKey) =>
        id === 'cambridge' ? t('programs.cambridge.summary') : t(`programs.${id}.description`);

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'ArrowLeft') go(active - 1);
        if (event.key === 'ArrowRight') go(active + 1);
    };

    return (
        <section id="stages-section" className="pt-14 sm:pt-20 pb-2.5 bg-slate-50 border-b border-slate-200 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div data-reveal-group className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 sm:mb-6">
                    <div>
                        <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                            {t('stages.label')}
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-black text-school-navy tracking-tight mt-1">
                            {t('stages.title')}
                        </h2>
                    </div>

                    <p className="mt-2.5 sm:mt-0 text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                        <span className="inline-block bg-school-ice/45 text-school-navy font-bold px-2 py-0.5 rounded-md border-b-2 border-school-terracotta mr-1">
                            {t('common.ecosystemAccent')}
                        </span>
                        {t('common.ecosystemRest')}
                    </p>
                </div>

                <div ref={carouselRef}>
                    <div
                        // Карточки появляются от центра к краям, когда карусель доехала до экрана
                        data-reveal-group="together"
                        className="stage-deck"
                        onKeyDown={onKeyDown}
                        onTouchStart={event => {
                            touchX.current = event.touches[0].clientX;
                        }}
                        onTouchEnd={event => {
                            if (touchX.current === null) return;
                            const moved = event.changedTouches[0].clientX - touchX.current;
                            touchX.current = null;
                            if (Math.abs(moved) > SWIPE) go(active + (moved < 0 ? 1 : -1));
                        }}
                    >
                        {CARDS.map((id, index) => {
                            const offset = around(index, active);
                            const distance = Math.abs(offset);
                            const look = LOOKS[distance];
                            const isActive = distance === 0;
                            const jumped = Math.abs(offset - around(index, from)) > 2;
                            const name = t(`programs.${id}.name`);
                            const image = IMAGES[id];

                            return (
                                <Link
                                    key={id}
                                    to={stagePath(id)}
                                    state={{ scroll: 'programs' } satisfies LinkState}
                                    // Боковая карточка сначала выезжает в центр, и только потом это ссылка
                                    onClick={event => {
                                        if (isActive) return;
                                        event.preventDefault();
                                        go(index);
                                    }}
                                    aria-current={isActive ? 'true' : undefined}
                                    aria-label={isActive ? undefined : t('stages.show', { name })}
                                    data-jump={jumped ? '' : undefined}
                                    draggable={false}
                                    style={
                                        {
                                            '--x': Math.sign(offset) * look.x,
                                            '--s': look.s,
                                            '--veil': look.veil,
                                            '--lift': isActive ? 1 : 0,
                                            // Очередь появления: сначала средняя карточка, потом соседние
                                            '--dist': distance,
                                            zIndex: 10 - distance,
                                        } as CSSProperties
                                    }
                                    // Все размеры внутри карточки заданы в em: карточка уменьшается целиком,
                                    // как картинка, и на любом экране выглядит одинаково
                                    className="stage-card group bg-white rounded-[1.5em] border border-slate-200/90 shadow-xs flex flex-col"
                                >
                                    <div className="relative h-[13.5em] shrink-0 overflow-hidden rounded-t-[calc(1.5em-1px)] bg-slate-100">
                                        {image ? (
                                            <img
                                                src={image}
                                                alt={name}
                                                loading="lazy"
                                                decoding="async"
                                                draggable={false}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <StageArt />
                                        )}
                                        <span className="absolute bottom-[1.1em] right-[1.1em] px-[0.9em] py-[0.36em] rounded-full bg-school-navy/90 text-white text-[0.6875em] leading-[1.45] font-bold">
                                            {t(`programs.${id}.ages`)}
                                        </span>
                                    </div>

                                    <div className="p-[1.25em] flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-[1.125em] leading-tight font-black text-school-navy tracking-tight">
                                                {name}
                                            </h3>
                                            <p className="text-[0.75em] leading-[1.35] font-bold text-school-terracotta mt-[0.3em]">
                                                {t(`programs.${id}.tagline`)}
                                            </p>
                                            <p className="text-[0.75em] text-slate-500 leading-relaxed mt-[1em]">
                                                {summary(id)}
                                            </p>
                                        </div>

                                        <div className="mt-[1.67em] pt-[1.17em] border-t border-slate-100 flex items-center justify-between text-[0.75em] leading-[1.35] font-bold text-school-navy group-hover:text-school-terracotta transition-colors">
                                            <span>{t('stages.more')}</span>
                                            <ArrowRight className="size-[1.33em] group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div data-reveal className="stage-dots">
                        {CARDS.map((id, index) => {
                            const offset = around(index, active);
                            const look = DOT_LOOKS[Math.abs(offset)];

                            return (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => go(index)}
                                    aria-label={t('stages.show', { name: t(`programs.${id}.name`) })}
                                    aria-current={offset === 0 ? 'true' : undefined}
                                    data-jump={Math.abs(offset - around(index, from)) > 2 ? '' : undefined}
                                    style={{ '--x': offset, '--s': look.s, '--o': look.o } as CSSProperties}
                                    className="stage-dot"
                                >
                                    <span />
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
