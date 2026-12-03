import { ArrowRight } from 'lucide-react';
import type { EducationStageKey } from '../education/EducationView';

interface EducationStagesProps {
  onSelectProgram: (stage: EducationStageKey) => void;
}

interface StageCard {
  key: EducationStageKey;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const STAGES: StageCard[] = [
  {
    key: 'kindergarten',
    badge: '2–6 лет',
    title: 'Детский сад Global Kids',
    subtitle: 'Время первых открытий',
    description:
      'Закладываем основу будущих знаний и самостоятельности. Учимся через игру — Learn & Play, знакомимся с английским, пробуем новое в кружках и секциях. Заботливые педагоги помогают подготовиться к школе в знакомой, безопасной среде.',
    image: '/images/kindergarden.webp',
  },
  {
    key: 'primary',
    badge: '1–4 классы',
    title: 'Начальная школа',
    subtitle: 'Время поверить в свои силы',
    description:
      'Развиваем математическое мышление, грамотную речь и навыки общения на английском. Учимся разбираться в заданиях, объяснять свои решения и работать самостоятельно.',
    image: '/images/primary.webp',
  },
  {
    key: 'middle',
    badge: '5–8 классы',
    title: 'Средняя школа',
    subtitle: 'Время открывать свои возможности',
    description:
      'Углубляем знания и применяем их в проектах и практических задачах. Учимся общаться на иностранных языках, пробуем себя в кружках и спорте, находим свои сильные стороны.',
    image: '/images/middle.webp',
  },
  {
    key: 'high',
    badge: '9–11 классы',
    title: 'Профильные классы',
    subtitle: 'Время узнать себя и выбрать свой путь',
    description:
      'Профориентация и больше времени на предметы выбранного направления. Подготовка к IELTS, SAT и поступлению в зарубежные университеты. Увлекательные факультативы на выбор.',
    image: '/images/high.webp',
  },
];

export const EducationStages = ({ onSelectProgram }: EducationStagesProps) => {
  return (
    <section id="stages-section" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
              ОБРАЗОВАНИЕ
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-school-navy tracking-tight mt-1">
              Образовательные ступени
            </h2>
          </div>

          <p className="mt-2.5 sm:mt-0 text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
            <span className="inline-block bg-school-ice/45 text-school-navy font-bold px-2 py-0.5 rounded-md border-b-2 border-school-terracotta mr-1">
              Единая образовательная экосистема
            </span>
            от раннего детства до поступления в ведущие мировые вузы.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage) => (
            <div
              key={stage.key}
              onClick={() => onSelectProgram(stage.key)}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-school-navy/90 text-white text-[11px] font-bold backdrop-blur-xs">
                  {stage.badge}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-school-navy tracking-tight">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-bold text-school-terracotta mt-0.5">
                    {stage.subtitle}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-3">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-school-navy group-hover:text-school-terracotta transition-colors">
                  <span>Подробнее</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};