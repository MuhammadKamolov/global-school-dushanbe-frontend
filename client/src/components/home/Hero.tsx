import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { HERO_PHONE_MEDIA } from '../../config';

/** Очередь появления строки на первом экране: чем больше номер, тем позже. */
const rise = (order: number) => ({ '--i': order }) as CSSProperties;

interface HeroProps {
    onOpenModal: () => void;
    onExploreStages: () => void;
}

export const Hero = ({ onOpenModal, onExploreStages }: HeroProps) => {
    const { t } = useTranslation();

    return (
        <section className="hero-frame relative w-full bg-slate-900 text-white min-h-[560px] max-h-[960px] flex items-center justify-center overflow-hidden">
            {/*
                Снимок шире оригинала и прижат верхом: так в кадр попадают и логотип
                на здании, и дети внизу. 60% по горизонтали — чтобы на телефоне, где видна
                только узкая часть снимка, в ней оказалась башня с логотипом.
            */}
            <picture>
                {/* Вырезка вокруг тех же 60%: на телефоне видно то же самое, а файл втрое легче */}
                <source media={HERO_PHONE_MEDIA} srcSet="/images/hero-image-phone.webp" />
                <img
                    src="/images/hero-image-wide.webp"
                    alt={t('hero.imageAlt')}
                    fetchPriority="high"
                    decoding="sync"
                    className="absolute inset-0 w-full h-full object-cover object-[60%_0%] pointer-events-none"
                />
            </picture>

            {/* Темнее всего в середине, под текстом; сверху логотип, снизу дети — там светлее */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-b from-slate-950/30 via-slate-950/50 to-slate-950/30"
            />

            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
                <div className="hero-rise inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-school-navy-dark/75 backdrop-blur-md border border-white/25 text-school-ice text-[8.5px] sm:text-xs font-semibold tracking-normal sm:tracking-wide uppercase whitespace-nowrap mb-5 shadow-sm">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-school-terracotta shrink-0" />
                    <span>{t('hero.badge')}</span>
                </div>

                <h1 style={rise(1)} className="hero-rise text-2xl uppercase sm:text-3xl lg:text-[38px] xl:text-[42px] font-black tracking-tight leading-[1.12] text-balance xl:whitespace-nowrap [text-shadow:0_2px_16px_rgba(10,18,44,0.9)]">
                    Global School&nbsp;—{' '}
                    <span className="text-school-ice">{t('hero.titleAccent')}</span>
                </h1>

                <p style={rise(2)} className="hero-rise mt-3.5 text-base sm:text-lg lg:text-xl text-white font-semibold leading-[1.35] text-balance xl:whitespace-nowrap [text-shadow:0_2px_12px_rgba(10,18,44,0.95)]">
                    <span className="text-school-ice font-bold border-school-terracotta pb-0.5">
                        {t('common.ecosystemAccent')}
                    </span>{' '}
                    {t('common.ecosystemRest')}
                </p>

                <p style={rise(3)} className="hero-rise mt-5 sm:mt-7 text-[11px] sm:text-[15px] font-bold text-white leading-[1.3] text-balance xl:whitespace-nowrap [text-shadow:0_2px_12px_rgba(10,18,44,0.95)]">
                    {t('hero.promise')}
                </p>

                <div style={rise(4)} className="hero-rise mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="w-full sm:w-auto px-7 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-lg cursor-pointer whitespace-nowrap"
                    >
                        {t('hero.ctaInterview')}
                    </button>

                    <button
                        type="button"
                        onClick={onExploreStages}
                        className="w-full sm:w-auto px-7 py-3.5 bg-school-navy-dark/80 hover:bg-school-navy-dark text-white text-xs sm:text-sm font-bold rounded-xl border border-white/30 backdrop-blur-md transition-all cursor-pointer whitespace-nowrap shadow-lg"
                    >
                        {t('hero.ctaPrograms')}
                    </button>
                </div>
            </div>
        </section>
    );
};
