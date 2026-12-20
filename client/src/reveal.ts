/*
 * Плавное появление блоков при прокрутке: блок проявляется и чуть поднимается,
 * когда доезжает до экрана.
 *
 *   data-reveal                   — появляется сам блок;
 *   data-reveal-group             — появляются его дети, по очереди с небольшой задержкой;
 *   data-reveal-group="together"  — то же, но очередь запускается, когда на экран доехал сам
 *                                   блок. Нужно там, где часть детей стоит за краем экрана
 *                                   (карусель): иначе они так и остались бы спрятанными.
 *
 * Прятать блоки начинаем только после запуска этого скрипта (класс reveal-on на <html>):
 * если скрипт не загрузился или анимации отключены, вся страница видна сразу.
 * Отметку «показан» ставим в data-revealed, а не в class: класс React перезапишет
 * при следующей отрисовке, а незнакомый ему атрибут не тронет.
 */
export const startReveal = (root: HTMLElement) => {
    if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
    ) {
        return () => {};
    }

    const isTogether = (el: Element | null | undefined): el is HTMLElement =>
        el instanceof HTMLElement && el.dataset.revealGroup === 'together';

    const items = (group: HTMLElement) =>
        Array.from(group.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement,
        );

    const show = (el: HTMLElement) => {
        if (el.dataset.revealed) return;
        el.dataset.revealed = 'anim';
        // Когда анимация доиграла, меняем отметку. Иначе браузер проиграл бы появление заново,
        // если у блока потом на время включится другая анимация
        const done = (event: AnimationEvent) => {
            if (event.target !== el) return;
            el.dataset.revealed = 'done';
            el.removeEventListener('animationend', done);
        };
        el.addEventListener('animationend', done);
    };

    const observer = new IntersectionObserver(
        entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const target = entry.target as HTMLElement;
                if (isTogether(target)) items(target).forEach(show);
                else show(target);
                observer.unobserve(target);
            }
        },
        // Блок должен зайти на экран чуть глубже нижнего края, иначе появление не видно
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    // initial — блоки, которые были на странице до запуска: видимые не трогаем, чтобы не мигали
    const add = (el: HTMLElement, initial: boolean) => {
        const targets = isTogether(el) ? items(el) : [el];
        if (targets.every(target => target.dataset.revealed)) return;
        if (initial && el.getBoundingClientRect().top < window.innerHeight) {
            for (const target of targets) target.dataset.revealed = 'now';
            return;
        }
        observer.observe(el);
    };

    const scan = (scope: HTMLElement, initial: boolean) => {
        const groups = scope.matches('[data-reveal-group]') ? [scope] : [];
        groups.push(...scope.querySelectorAll<HTMLElement>('[data-reveal-group]'));
        for (const group of groups) {
            items(group).forEach((child, index) => {
                child.dataset.reveal = '';
                child.style.setProperty('--i', String(Math.min(index, 5)));
            });
            if (isTogether(group)) add(group, initial);
        }

        const singles = scope.matches('[data-reveal]') ? [scope] : [];
        singles.push(...scope.querySelectorAll<HTMLElement>('[data-reveal]'));
        for (const el of singles) {
            // За детей такой группы отвечает сама группа
            if (!isTogether(el.parentElement)) add(el, initial);
        }
    };

    scan(root, true);
    document.documentElement.classList.add('reveal-on');

    // Новые страницы и вкладки появляются позже — подхватываем их блоки
    const mutations = new MutationObserver(records => {
        for (const record of records) {
            record.addedNodes.forEach(node => {
                if (!(node instanceof HTMLElement)) return;
                const group = node.parentElement?.closest<HTMLElement>('[data-reveal-group]');
                scan(group && group === node.parentElement ? group : node, false);
            });
        }
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
        observer.disconnect();
        mutations.disconnect();
        document.documentElement.classList.remove('reveal-on');
    };
};
