interface HeroProps {
    onOpenModal: () => void;
    onExploreStages: () => void;
}

export const Hero = ({ onOpenModal, onExploreStages }: HeroProps) => {
    return (
        <section className="relative w-full bg-slate-900 text-white h-[calc(100vh-136px)] min-h-[560px] max-h-[820px] flex items-center justify-center overflow-hidden">
            <img
                src="/images/hero-image-main.webp"
                alt="Здание международной школы Global School в Душанбе"
                fetchPriority="high"
                decoding="sync"
                className="absolute inset-0 w-full h-full object-cover object-[center_32%] pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-b from-slate-950/35 via-slate-950/45 to-slate-950/75"
            />

            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-school-navy-dark/75 backdrop-blur-md border border-white/25 text-school-ice text-[8.5px] sm:text-xs font-semibold tracking-normal sm:tracking-wide uppercase whitespace-nowrap mb-5 shadow-sm">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-school-terracotta shrink-0" />
                    <span>ДУШАНБЕ · ЧАСТНАЯ ШКОЛА И ДЕТСКИЙ САД · 1–11 КЛАССЫ</span>
                </div>

                <h1 className="text-2xl uppercase sm:text-3xl lg:text-[38px] xl:text-[42px] font-black tracking-tight leading-[1.12] lg:whitespace-nowrap [text-shadow:0_2px_16px_rgba(10,18,44,0.9)]">
                    Global School —{' '}
                    <span className="text-school-ice">образование, которому доверяют.</span>
                </h1>

                <p className="mt-3.5 text-base sm:text-lg lg:text-xl text-white font-semibold leading-[1.35] lg:whitespace-nowrap [text-shadow:0_2px_12px_rgba(10,18,44,0.95)]">
                    <span className="text-school-ice font-bold border-school-terracotta pb-0.5">
                        Единая образовательная экосистема
                    </span>{' '}
                    от раннего детства до поступления в ведущие мировые вузы.
                </p>

                <p className="mt-5 sm:mt-7 text-[11px] sm:text-[15px] font-bold text-white leading-[1.3] lg:whitespace-nowrap [text-shadow:0_2px_12px_rgba(10,18,44,0.95)]">
                    Мы даём вашему ребёнку сильный старт во взрослую жизнь.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="w-full sm:w-auto px-7 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-lg cursor-pointer whitespace-nowrap"
                    >
                        Записаться на собеседование
                    </button>

                    <button
                        type="button"
                        onClick={onExploreStages}
                        className="w-full sm:w-auto px-7 py-3.5 bg-school-navy-dark/80 hover:bg-school-navy-dark text-white text-xs sm:text-sm font-bold rounded-xl border border-white/30 backdrop-blur-md transition-all cursor-pointer whitespace-nowrap shadow-lg"
                    >
                        Выбрать программу ↓
                    </button>
                </div>
            </div>
        </section>
    );
};
