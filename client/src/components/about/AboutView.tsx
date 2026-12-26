import { ShieldCheck, ArrowRight, CheckCircle2, Building } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { TEAM_LOGO, TEAM_PHOTOS } from '../../data/team';
import { TAB_PATHS } from '../../routes';
import { BannerGlow } from '../layout/BannerGlow';

// Тексты лежат в переводах (about.*), здесь только то, что от языка не зависит.
const FACILITY_MEDIA = [
    {
        tag: 'Science Lab',
        imageUrl:
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    },
    {
        tag: 'Media Library',
        imageUrl:
            'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
    },
    {
        tag: 'Athletics',
        imageUrl:
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    },
];

const STATS = [
    { value: '1 : 8', color: 'text-school-navy' },
    { value: '7.8', color: 'text-school-terracotta' },
    { value: '100%', color: 'text-school-navy' },
    { value: '16+', color: 'text-emerald-600' },
];

interface AboutViewProps {
    onOpenModal: () => void;
}

export const AboutView = ({ onOpenModal }: AboutViewProps) => {
    const { t } = useTranslation();
    const stats = t('about.stats', { returnObjects: true });
    const team = t('teachers.people', { returnObjects: true });
    const faculty = t('about.faculty', { returnObjects: true });
    const facilities = t('about.facilities', { returnObjects: true });

    return (
        <div className="py-12 sm:py-16 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-school-navy text-white rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden shadow-xl">
                    <BannerGlow />

                    <div className="rise-group relative z-10 max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-school-ice text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                            <ShieldCheck size={14} aria-hidden="true" />
                            <span>{t('about.license')}</span>
                        </div>

                        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-[1.12] mb-4">
                            {t('about.title')}
                        </h1>

                        <p className="text-xs sm:text-base text-slate-300 leading-[1.45] mb-6">
                            {t('about.lead')}
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={onOpenModal}
                                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-3 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[10px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-wider rounded-xl transition shadow-md cursor-pointer text-center sm:whitespace-nowrap"
                            >
                                <span>{t('about.ctaOpenDay')}</span>
                                <ArrowRight size={14} className="shrink-0" />
                            </button>
                            <Link
                                to={TAB_PATHS.education}
                                className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition border border-white/20"
                            >
                                <span>{t('about.ctaCurriculum')}</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div data-reveal-group className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs text-center"
                        >
                            <span
                                className={`text-3xl sm:text-4xl font-black block mb-1 ${STATS[index]?.color ?? 'text-school-navy'}`}
                            >
                                {STATS[index]?.value}
                            </span>
                            <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                                {stat.label}
                            </span>
                            <span className="text-[11px] text-slate-400 mt-1 block">
                                {stat.note}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mb-16">
                    <div data-reveal-group className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
                        <div>
                            <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                                {t('about.facultyLabel')}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight mt-1">
                                {t('about.facultyTitle')}
                            </h2>
                        </div>
                        <p className="mt-2 sm:mt-0 text-xs sm:text-sm text-slate-500 max-w-md">
                            {t('teachers.lead')}
                        </p>
                    </div>

                    {/*
                      * Те же люди и фотографии, что в блоке команды на главной: имя и должность — из teachers.people,
                      * образование, сертификаты и опыт — из about.faculty (по порядку людей). Пустые поля не показываем.
                      */}
                    <ul data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                        {team.map((person, index) => {
                            const details = faculty[index];
                            const certifications = details?.certifications.filter(Boolean) ?? [];

                            return (
                                <li
                                    // Список постоянный и не переставляется, поэтому ключ — номер
                                    key={index}
                                    className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs flex flex-col hover:shadow-md transition"
                                >
                                    {/* Верх портрета: лицо, плечи и логотип в углу. Нижняя часть кадра сюда не попадает */}
                                    <div className="relative aspect-square overflow-hidden bg-school-navy">
                                        {TEAM_PHOTOS[index] && (
                                            <>
                                                <img
                                                    src={TEAM_PHOTOS[index]}
                                                    width={900}
                                                    height={1200}
                                                    alt=""
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                                />
                                                <img
                                                    src={TEAM_LOGO}
                                                    width={600}
                                                    height={560}
                                                    alt=""
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="absolute left-[6.5%] top-[6.5%] w-[33%] h-auto"
                                                />
                                            </>
                                        )}
                                    </div>

                                    <div className="p-6 flex flex-col grow">
                                        <h3 className="text-base font-bold text-school-navy mb-0.5">
                                            {person.name}
                                        </h3>
                                        <span className="text-xs font-semibold text-school-terracotta block mb-3">
                                            {person.role}
                                        </span>

                                        {details?.degree && (
                                            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                                                {details.degree}
                                            </p>
                                        )}

                                        {certifications.length > 0 && (
                                            <ul className="space-y-1.5 mb-4">
                                                {certifications.map((cert, certIndex) => (
                                                    <li
                                                        key={certIndex}
                                                        className="flex items-center gap-1.5 text-[11px] text-slate-500"
                                                    >
                                                        <CheckCircle2
                                                            size={13}
                                                            className="text-emerald-600 shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{cert}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {details?.experience && (
                                            // mt-auto: строка опыта стоит у нижнего края, даже если текста выше мало
                                            <div className="mt-auto pt-3 border-t border-slate-100 text-[11px] font-medium text-slate-400">
                                                {t('about.experience', { value: details.experience })}
                                            </div>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="mb-16">
                    <div data-reveal-group className="mb-8">
                        <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                            {t('about.campusLabel')}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight mt-1">
                            {t('about.campusTitle')}
                        </h2>
                    </div>

                    <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {facilities.map((facility, index) => (
                            <div
                                key={facility.title}
                                className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs group"
                            >
                                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                                    <img
                                        src={FACILITY_MEDIA[index]?.imageUrl}
                                        alt={facility.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-school-navy shadow-xs">
                                        {FACILITY_MEDIA[index]?.tag}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-base font-bold text-school-navy mb-2">
                                        {facility.title}
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        {facility.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div data-reveal className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-school-navy rounded-2xl shrink-0">
                            <Building size={24} aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-school-navy mb-1">
                                {t('about.complianceTitle')}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
                                {t('about.complianceText')}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="w-full md:w-auto px-6 py-3 bg-school-navy hover:bg-school-navy-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer shrink-0"
                    >
                        {t('about.complianceCta')}
                    </button>
                </div>
            </div>
        </div>
    );
};
