import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { EducationStageKey } from '../education/EducationView';
import { stagePath, type LinkState } from '../../routes';

// Тексты ступеней лежат в переводах (programs.*), здесь только то, что от языка не зависит.
const STAGES: { key: EducationStageKey; image: string }[] = [
  { key: 'kindergarten', image: '/images/kindergarden.webp' },
  { key: 'primary', image: '/images/primary.webp' },
  { key: 'middle', image: '/images/middle.webp' },
  { key: 'high', image: '/images/high.webp' },
];

export const EducationStages = () => {
  const { t } = useTranslation();

  return (
    <section id="stages-section" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage) => (
            <Link
              key={stage.key}
              to={stagePath(stage.key)}
              state={{ scroll: 'programs' } satisfies LinkState}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={stage.image}
                  alt={t(`programs.${stage.key}.name`)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-school-navy/90 text-white text-[11px] font-bold">
                  {t(`programs.${stage.key}.ages`)}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-school-navy tracking-tight">
                    {t(`programs.${stage.key}.name`)}
                  </h3>
                  <p className="text-xs font-bold text-school-terracotta mt-0.5">
                    {t(`programs.${stage.key}.tagline`)}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-3">
                    {t(`programs.${stage.key}.description`)}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-school-navy group-hover:text-school-terracotta transition-colors">
                  <span>{t('stages.more')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};