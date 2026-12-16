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
import { Link, useNavigationType } from 'react-router';
import { STAGE_KEYS, TAB_PATHS, stagePath, type LinkState } from '../../routes';
import { BannerGlow } from '../layout/BannerGlow';

export type EducationStageKey = 'kindergarten' | 'primary' | 'middle' | 'high';

interface EducationViewProps {
    onOpenModal: () => void;
    selectedStage: EducationStageKey;
}

// Тексты программ лежат в переводах (programs.*).

export const EducationView = ({ onOpenModal, selectedStage }: EducationViewProps) => {
    const { t } = useTranslation();
    // При первом открытии текст уже на экране, прятать его ради анимации нельзя
    const isFirstOpen = useNavigationType() === 'POP';
    const currentProgram = t(`programs.${selectedStage}`, { returnObjects: true });

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
                <section className="bg-school-navy text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
                    <BannerGlow />

                    <div className="relative z-10 max-w-3xl">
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
                <div id="program-tabs" className="flex flex-wrap gap-2 mb-5">
                    {STAGE_KEYS.map(key => {
                        const isActive = selectedStage === key;
                        return (
                            <Link
                                key={key}
                                to={stagePath(key)}
                                state={{ scroll: 'keep' } satisfies LinkState}
                                aria-current={isActive ? 'page' : undefined}
                                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition ${
                                    isActive
                                        ? 'bg-school-navy text-white shadow-sm'
                                        : 'bg-white text-slate-600 hover:text-school-navy border border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                {t(`programs.${key}.name`)} · {t(`programs.${key}.ages`)}
                            </Link>
                        );
                    })}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
                    {/* Новый key — новый блок: так анимация появления играет при каждой смене вкладки */}
                    <div key={selectedStage} className={isFirstOpen ? '' : 'content-in'}>
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                            <div className="max-w-3xl">
                                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-school-ice/50 text-school-navy text-[10px] font-extrabold tracking-wider uppercase">
                                        {t('education.ageCategory', { ages: currentProgram.ages })}
                                    </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl font-black text-school-navy tracking-tight">
                                    {currentProgram.tagline}
                                </h2>
                                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {currentProgram.description}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div>
                                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-school-navy mb-2.5">
                                    <BookOpen className="w-3.5 h-3.5 text-school-terracotta" />
                                    <span>{t('education.subjects')}</span>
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
                                    <span>{t('education.schedule')}</span>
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
                                        <span>{t('education.outcomes')}</span>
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
                                </div>

                                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-bold text-school-navy">
                                            {t('education.introTitle')}
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            {t('education.introText')}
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

                <div id="clubs-section" className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
                        <Globe className="w-5 h-5 text-school-terracotta mb-2.5" />
                        <h3 className="text-sm font-bold text-school-navy">{t('education.bilingualTitle')}</h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {t('education.bilingualText')}
                        </p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
                        <Palette className="w-5 h-5 text-school-terracotta mb-2.5" />
                        <h3 className="text-sm font-bold text-school-navy">
                            {t('education.clubsTitle')}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {t('education.clubsText')}
                        </p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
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
