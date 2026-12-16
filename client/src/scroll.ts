const DURATION = 600;

// Быстрый старт и мягкая остановка
const ease = (progress: number) => 1 - (1 - progress) ** 4;

let stopCurrent: (() => void) | null = null;

/**
 * Плавно прокручивает страницу к нужной высоте за постоянное время.
 * Встроенный behavior: 'smooth' не подходит: он обрывается, если страница в этот момент меняется.
 * from — откуда начать; без него прокрутка идёт с текущего места.
 */
export const smoothScrollTo = (target: number, from = window.scrollY) => {
    stopCurrent?.();

    const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        jump(target);
        return;
    }

    jump(from);
    let frame = 0;
    let startedAt = 0;

    // Человек сам начал листать — не мешаем ему
    const controller = new AbortController();
    const stop = () => {
        cancelAnimationFrame(frame);
        controller.abort();
        stopCurrent = null;
    };
    for (const event of ['wheel', 'touchstart', 'keydown', 'mousedown']) {
        window.addEventListener(event, stop, { passive: true, signal: controller.signal });
    }
    stopCurrent = stop;

    const step = (now: number) => {
        startedAt ||= now;
        const progress = Math.min(1, (now - startedAt) / DURATION);
        jump(from + (target - from) * ease(progress));
        if (progress < 1) frame = requestAnimationFrame(step);
        else stop();
    };
    frame = requestAnimationFrame(step);
};

/** Где на странице начинается блок, с отступом сверху. */
export const topOf = (element: Element, offset = 0) =>
    Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset);
