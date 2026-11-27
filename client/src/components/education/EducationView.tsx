import { useState, useEffect, useRef } from 'react';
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
import type { TabType } from '../../types';

export type EducationStageKey = 'kindergarten' | 'primary' | 'middle' | 'high';

interface EducationViewProps {
  onNavigate: (tab: TabType) => void;
  onOpenModal: () => void;
  initialStage?: EducationStageKey;
  scrollTarget?: 'program' | 'clubs' | null;
  onScrollHandled?: () => void;
}

interface ProgramDetail {
  key: EducationStageKey;
  tabLabel: string;
  ageBadge: string;
  title: string;
  description: string;
  subjects: string[];
  schedule: { time: string; activity: string }[];
  outcomes: string[];
}

const PROGRAMS: Record<EducationStageKey, ProgramDetail> = {
  kindergarten: {
    key: 'kindergarten',
    tabLabel: 'Детский сад Global Kids · 2–6 лет',
    ageBadge: '2–6 лет',
    title: 'Время первых открытий',
    description:
      'Закладываем основу будущих знаний и самостоятельности. Учимся через игру — Learn & Play, знакомимся с английским, пробуем новое в кружках и секциях. Заботливые педагоги помогают подготовиться к школе в знакомой, безопасной среде.',
    subjects: [
      'English Communication Lab (Learn & Play)',
      'Развитие речи и подготовка к чтению',
      'Занимательная логика и математика',
      'Творческая мастерская, музыка и ритмика',
      'Сенсорное и эмоциональное развитие',
      'Спортивные игры и физкультура',
    ],
    schedule: [
      { time: '08:00 – 09:00', activity: 'Встреча детей, утренняя зарядка и завтрак' },
      { time: '09:00 – 11:30', activity: 'Игровые занятия Learn & Play и английский' },
      { time: '11:30 – 13:00', activity: 'Прогулка на закрытой территории и обед' },
      { time: '13:00 – 15:00', activity: 'Дневной сон и спокойные игры' },
      { time: '15:00 – 17:00', activity: 'Полдник, творческие кружки и чтение' },
    ],
    outcomes: [
      'Естественное восприятие английской речи на слух к первому классу',
      'Самостоятельность, уверенность и умение дружить в коллективе',
      'Мягкая адаптация к школьному режиму без стресса',
    ],
  },
  primary: {
    key: 'primary',
    tabLabel: 'Начальная школа · 1–4 классы',
    ageBadge: '1–4 классы',
    title: 'Время поверить в свои силы',
    description:
      'Развиваем математическое мышление, грамотную речь и навыки общения на английском. Учимся разбираться в заданиях, объяснять свои решения и работать самостоятельно.',
    subjects: [
      'Математика и олимпиадная логика',
      'Русский, таджикский и английский языки',
      'Cambridge Primary English & Science',
      'Окружающий мир и проектные исследования',
      'Информатика и основы алгоритмики',
      'Шахматы, спорт и художественная студия',
    ],
    schedule: [
      { time: '08:00 – 08:30', activity: 'Утренний сбор, завтрак и настрой на день' },
      { time: '08:30 – 12:30', activity: 'Основные академические уроки и английский' },
      { time: '12:30 – 13:30', activity: 'Горячий обед и активная перемена на воздухе' },
      { time: '13:30 – 15:30', activity: 'Выполнение домашних заданий с тьютором' },
      { time: '15:30 – 17:00', activity: 'Полдник, кружки и спортивные секции' },
    ],
    outcomes: [
      'Прочная база по математике, чтению и грамотному письму',
      'Уверенное общение на английском языке на базовом уровне',
      'Навык самостоятельной работы с учебными задачами',
    ],
  },
  middle: {
    key: 'middle',
    tabLabel: 'Средняя школа · 5–8 классы',
    ageBadge: '5–8 классы',
    title: 'Время открывать свои возможности',
    description:
      'Углубляем знания и применяем их в проектах и практических задачах. Учимся общаться на иностранных языках, пробуем себя в кружках и спорте, находим свои сильные стороны.',
    subjects: [
      'Алгебра, геометрия и прикладная математика',
      'Физика, химия и биология с лабораторными',
      'Углублённый английский + второй иностранный',
      'Программирование (Python) и робототехника',
      'История, география и критическое мышление',
      'Дебатный клуб, олимпиадная подготовка и спорт',
    ],
    schedule: [
      { time: '08:00 – 13:15', activity: 'Академические блоки и лабораторные практикумы' },
      { time: '13:15 – 14:00', activity: 'Обед и отдых в кампусе' },
      { time: '14:00 – 15:30', activity: 'Проектная работа и консультации с педагогами' },
      { time: '15:30 – 17:00', activity: 'Клубы по интересам, дебаты, IT и спорт' },
    ],
    outcomes: [
      'Умение защищать собственные исследовательские проекты',
      'Уровень английского B1–B2 и участие в предметных олимпиадах',
      'Понимание своих сильных сторон перед выбором профиля',
    ],
  },
  high: {
    key: 'high',
    tabLabel: 'Профильные классы · 9–11 классы',
    ageBadge: '9–11 классы',
    title: 'Время узнать себя и выбрать свой путь',
    description:
      'Профориентация и больше времени на предметы выбранного направления. Подготовка к IELTS, SAT и поступлению в зарубежные университеты. Увлекательные факультативы на выбор.',
    subjects: [
      'Интенсивная подготовка к IELTS (целевой балл 7.0+)',
      'Подготовка к SAT / предметным экзаменам',
      'Профильные модули: STEM, IT, Экономика и Бизнес, Гуманитарный',
      'Академическое письмо и подготовка мотивационных эссе',
      'Профориентация и сопровождение поступления в вузы',
      'Элективные курсы и факультативы по выбору ученика',
    ],
    schedule: [
      { time: '08:00 – 13:30', activity: 'Профильные предметы и языковые интенсивы' },
      { time: '13:30 – 14:15', activity: 'Обед и общение с кураторами' },
      { time: '14:15 – 16:00', activity: 'Практикумы IELTS / SAT и пробные тестирования' },
      { time: '16:00 – 17:00', activity: 'Индивидуальные консультации по поступлению' },
    ],
    outcomes: [
      'Официальный сертификат IELTS и готовое портфолио абитуриента',
      'Осознанный выбор профессии и университета мечты',
      'Поступление в ведущие вузы Таджикистана, СНГ, Европы, США и Азии',
    ],
  },
};

export const EducationView = ({
  onNavigate,
  onOpenModal,
  initialStage = 'kindergarten',
  scrollTarget = null,
  onScrollHandled,
}: EducationViewProps) => {
  const [selectedStage, setSelectedStage] = useState<EducationStageKey>(initialStage);
  const [prevInitialStage, setPrevInitialStage] = useState<EducationStageKey>(initialStage);
  const programsSectionRef = useRef<HTMLElement | null>(null);
  const clubsSectionRef = useRef<HTMLDivElement | null>(null);

  if (initialStage !== prevInitialStage) {
    setPrevInitialStage(initialStage);
    setSelectedStage(initialStage);
  }

  useEffect(() => {
    if (!scrollTarget) return;

    const timer = window.setTimeout(() => {
      const targetEl =
        scrollTarget === 'clubs' ? clubsSectionRef.current : programsSectionRef.current;

      if (targetEl) {
        const headerOffset = 120;
        const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementPosition - headerOffset),
          behavior: 'smooth',
        });
      }
      onScrollHandled?.();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [scrollTarget, initialStage, onScrollHandled]);

  const currentProgram = PROGRAMS[selectedStage];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Верхний баннер раздела */}
      <section className="bg-school-navy text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
            Академическая система
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Образовательные программы
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Непрерывный образовательный маршрут от раннего детства до выпуска из 11 класса. Каждая ступень плавно готовит ребёнка к следующему академическому уровню без разрывов в программе.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 px-6 py-3 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
            >
              <span>Подобрать программу для ребёнка</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Переключатель ступеней образования */}
      <section
        ref={programsSectionRef}
        id="programs-tabs"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
          {(Object.keys(PROGRAMS) as EducationStageKey[]).map((key) => {
            const prog = PROGRAMS[key];
            const isActive = selectedStage === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedStage(key)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-school-navy text-white shadow-md'
                    : 'bg-white text-slate-600 hover:text-school-navy border border-slate-200 hover:border-slate-300'
                }`}
              >
                {prog.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Карточка выбранной ступени */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-md bg-school-ice/50 text-school-navy text-[11px] font-extrabold tracking-wider uppercase mb-3">
              ВОЗРАСТНАЯ КАТЕГОРИЯ: {currentProgram.ageBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-school-navy tracking-tight">
              {currentProgram.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {currentProgram.description}
            </p>
          </div>

          {/* 3 колонки: Дисциплины, Распорядок, Результаты */}
          <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Ключевые дисциплины */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-school-navy mb-4">
                <BookOpen className="w-4 h-4 text-school-terracotta" />
                <span>Ключевые дисциплины</span>
              </div>
              <ul className="space-y-2.5">
                {currentProgram.subjects.map((subject) => (
                  <li
                    key={subject}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-school-terracotta mt-1.5 shrink-0" />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Распорядок полного дня */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-school-navy mb-4">
                <Clock className="w-4 h-4 text-school-terracotta" />
                <span>Распорядок полного дня</span>
              </div>
              <div className="space-y-3">
                {currentProgram.schedule.map((item) => (
                  <div
                    key={item.time}
                    className="border-l-2 border-school-navy/20 pl-3.5 py-0.5"
                  >
                    <div className="text-xs font-bold text-school-navy">{item.time}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{item.activity}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Результаты ступени */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-school-navy mb-4">
                <Sparkles className="w-4 h-4 text-school-terracotta" />
                <span>Результаты ступени</span>
              </div>
              <ul className="space-y-3">
                {currentProgram.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <p className="text-xs font-bold text-school-navy">
                  Хотите познакомиться с педагогами?
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Запишитесь на экскурсию по кампусу и индивидуальную консультацию.
                </p>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="mt-3 w-full py-2.5 bg-school-navy hover:bg-school-navy-dark text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Записаться на консультацию
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Дополнительные преимущества (включая кружки и секции) */}
        <div
          ref={clubsSectionRef}
          id="clubs-section"
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <Globe className="w-6 h-6 text-school-terracotta mb-3" />
            <h3 className="text-base font-bold text-school-navy">Билингвальная среда</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Ежедневная языковая практика, разговорные клубы и подготовка к международным сертификатам Cambridge и IELTS.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <Palette className="w-6 h-6 text-school-terracotta mb-3" />
            <h3 className="text-base font-bold text-school-navy">Кружки и секции внутри дня</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Робототехника, программирование, шахматы, дебаты, творчество и спорт — без необходимости возить ребёнка по городу вечером.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <Award className="w-6 h-6 text-school-terracotta mb-3" />
            <h3 className="text-base font-bold text-school-navy">Условия поступления и гранты</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Узнайте об этапах зачисления, стипендиях для талантливых учеников и грантах на сдачу IELTS.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-school-terracotta hover:underline cursor-pointer"
            >
              <span>Перейти в раздел «Поступление»</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationView;