interface StageItem {
  id: string;
  age: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
}

const stages: StageItem[] = [
  {
    id: 'kindergarten',
    age: '2–6 лет',
    title: 'Детский сад Global Kids',
    subtitle: 'Время первых открытий',
    description:
      'Закладываем основу будущих знаний и самостоятельности. Учимся через игру — Learn & Play, знакомимся с английским, пробуем новое в кружках и секциях. Заботливые педагоги помогают подготовиться к школе в знакомой, безопасной среде.',
    imageUrl: '/images/kindergarden.webp',
  },
  {
    id: 'primary',
    age: '1–4 классы',
    title: 'Начальная школа',
    subtitle: 'Время поверить в свои силы',
    description:
      'Развиваем математическое мышление, грамотную речь и навыки общения на английском. Учимся разбираться в заданиях, объяснять свои решения и работать самостоятельно.',
    imageUrl: '/images/primary.webp',
  },
  {
    id: 'middle',
    age: '5–8 классы',
    title: 'Средняя школа',
    subtitle: 'Время открывать свои возможности',
    description:
      'Углубляем знания и применяем их в проектах и практических задачах. Учимся общаться на иностранных языках, пробуем себя в кружках и спорте, находим свои сильные стороны.',
    imageUrl: '/images/middle.webp',
  },
  {
    id: 'high',
    age: '9–11 классы',
    title: 'Профильные классы',
    subtitle: 'Время узнать себя и выбрать свой путь',
    description:
      'Профориентация и больше времени на предметы выбранного направления. Подготовка к IELTS, SAT и поступлению в зарубежные университеты. Увлекательные факультативы на выбор.',
    imageUrl: '/images/high.webp',
  },
];

export const EducationStages = () => {
  return (
    <section id="stages-section" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
              Образование
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-school-navy tracking-tight mt-1">
              Образовательные ступени
            </h2>
          </div>
          <p className="mt-2 sm:mt-0 text-xs sm:text-sm text-slate-500 max-w-md">
            Единая образовательная экосистема от раннего детства до поступления в ведущие мировые вузы.
          </p>
        </div>

        {/* Сетка карточек: верх — полное фото без обрезки, низ — чистый текстовый блок */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Контейнер фото с альбомными пропорциями — картинка видна целиком */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                <img
                  src={stage.imageUrl}
                  alt={stage.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-school-navy/90 backdrop-blur-xs text-white shadow-xs">
                  {stage.age}
                </span>
              </div>

              {/* Текстовая часть карточки */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-school-navy tracking-tight mb-1 leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-semibold text-school-terracotta mb-2.5">
                    {stage.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-school-navy group-hover:text-school-terracotta transition-colors">
                  <span>Подробнее</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};