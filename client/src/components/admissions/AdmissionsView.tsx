import { useLayoutEffect, useRef, useState } from 'react';
import { HelpCircle, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BannerGlow } from '../layout/BannerGlow';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { WHATSAPP_URL } from '../../config';

interface AdmissionsViewProps {
    onOpenInquiryModal: () => void;
}

export const AdmissionsView = ({ onOpenInquiryModal }: AdmissionsViewProps) => {
    const { t, i18n } = useTranslation();
    const steps = t('admissions.steps', { returnObjects: true });
    const standards = t('admissions.standards', { returnObjects: true });
    const faqs = t('admissions.faqs', { returnObjects: true });

    // номер открытого вопроса; по индексу, чтобы он не закрывался при смене языка
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaqIndex(prev => (prev === index ? null : index));
    };

    // Ответы разной длины: с двумя строками блок ниже, с тремя — выше, и вся страница
    // под ним прыгала. Заранее оставляем место под самый длинный ответ: высота блока
    // вопросов больше не меняется, какой бы вопрос ни был открыт.
    const faqListRef = useRef<HTMLDivElement>(null);
    const [faqMinHeight, setFaqMinHeight] = useState<number>();
    useLayoutEffect(() => {
        const list = faqListRef.current;
        if (!list) return;

        const measure = () => {
            const items = Array.from(list.children) as HTMLElement[];
            let closed = 0;
            let tallestAnswer = 0;
            for (const item of items) {
                const button = item.querySelector('button');
                const answer = item.querySelector('[data-faq-answer]');
                // Высоты берём с долями пикселя и округляем вверх только сумму:
                // так блоку всегда хватает места и он не дёргается на один пиксель.
                // 2 — рамка карточки сверху и снизу
                closed += (button?.getBoundingClientRect().height ?? 0) + 2;
                tallestAnswer = Math.max(tallestAnswer, answer?.getBoundingClientRect().height ?? 0);
            }
            const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
            setFaqMinHeight(
                Math.ceil(closed + gap * Math.max(0, items.length - 1) + tallestAnswer),
            );
        };

        measure();
        // Ширина изменилась (поворот телефона, окно) — строки переносятся иначе, меряем заново
        let width = list.clientWidth;
        const observer = new ResizeObserver(() => {
            if (list.clientWidth === width) return;
            width = list.clientWidth;
            measure();
        });
        observer.observe(list);
        return () => observer.disconnect();
        // Тексты меняются только вместе с языком
    }, [i18n.language]);

    return (
        <div className="py-12 sm:py-16 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-school-navy text-white rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden shadow-xl">
                    <BannerGlow />

                    <div className="rise-group relative z-10 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-school-ice text-[10px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-school-terracotta shrink-0" />
                            <span>{t('admissions.badge')}</span>
                        </div>

                        <h1 className="text-2xl sm:text-5xl font-black text-white tracking-tight leading-[1.12] mb-3.5">
                            {t('admissions.title')}
                        </h1>

                        <p className="text-xs sm:text-base text-slate-300 leading-[1.45] mb-6">
                            {t('admissions.lead')}
                        </p>

                        <button
                            type="button"
                            onClick={onOpenInquiryModal}
                            className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider rounded-xl transition shadow-md cursor-pointer text-center sm:whitespace-nowrap"
                        >
                            <span>{t('admissions.cta')}</span>
                            <ArrowRight size={14} className="shrink-0" />
                        </button>
                    </div>
                </div>

                <div className="mb-16">
                    <div data-reveal-group className="mb-8">
                        <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                            {t('admissions.processLabel')}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight mt-1">
                            {t('admissions.processTitle')}
                        </h2>
                    </div>

                    <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((item, index) => (
                            <div
                                key={item.title}
                                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                            >
                                <div>
                                    <span className="text-2xl font-black text-school-ice block mb-3">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-base font-bold text-school-navy mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                                {/* Первый шаг можно сделать сразу: открыть форму или написать школе */}
                                {index === 0 && (
                                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                                        <button
                                            type="button"
                                            onClick={onOpenInquiryModal}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-xs transition cursor-pointer whitespace-nowrap"
                                        >
                                            <span>{t('header.apply')}</span>
                                            <ArrowRight size={12} className="shrink-0" aria-hidden="true" />
                                        </button>

                                        {WHATSAPP_URL && (
                                            <a
                                                href={WHATSAPP_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-bold text-school-navy hover:text-school-terracotta transition-colors"
                                            >
                                                <WhatsAppIcon className="w-4 h-4" />
                                                <span>WhatsApp</span>
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div data-reveal className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 mb-16 shadow-xs">
                    <div className="max-w-2xl mb-8">
                        <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                            {t('admissions.standardsLabel')}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight leading-[1.15]">
                            {t('admissions.standardsTitle')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
                        {standards.map(item => (
                            <div
                                key={item.title}
                                className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100"
                            >
                                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="block text-slate-800 text-sm mb-1">
                                        {item.title}
                                    </strong>
                                    {item.text}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Секция: Вопросы и ответы (FAQ Accordion) */}
                <div className="max-w-3xl mx-auto">
                    <div data-reveal-group className="text-center mb-8">
                        <div className="w-10 h-10 bg-amber-50 text-school-terracotta rounded-xl flex items-center justify-center mx-auto mb-2">
                            <HelpCircle size={20} aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight">
                            {t('admissions.faqTitle')}
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                            {t('admissions.faqLead')}
                        </p>
                    </div>

                    <div
                        ref={faqListRef}
                        data-reveal-group
                        // overflow-anchor: браузер не подкручивает страницу, пока ответы раскрываются
                        className="flex flex-col gap-3 [overflow-anchor:none]"
                        style={{ minHeight: faqMinHeight }}
                    >
                        {faqs.map((faq, index) => {
                            const isOpen = openFaqIndex === index;
                            return (
                                <div
                                    key={faq.question}
                                    className={`bg-white border rounded-2xl overflow-hidden shadow-xs transition-colors duration-300 ${
                                        isOpen ? 'border-school-navy/25' : 'border-slate-200/90'
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={isOpen}
                                        className="group w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                                    >
                                        <span className="text-xs sm:text-sm font-bold text-school-navy">
                                            {faq.question}
                                        </span>
                                        <span
                                            className={`size-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                                isOpen
                                                    ? 'bg-school-navy text-white'
                                                    : 'bg-slate-100 text-slate-400 group-hover:text-school-navy'
                                            }`}
                                        >
                                            <ChevronDown
                                                size={16}
                                                className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </button>

                                    {/*
                                        Ответ плавно раскрывается по высоте: строка сетки растёт от 0 до своей
                                        высоты (0fr → 1fr). Закрытый ответ остаётся на странице — его видит Google.
                                    */}
                                    <div
                                        aria-hidden={!isOpen}
                                        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                                            isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                        }`}
                                    >
                                        <div className="min-h-0 overflow-hidden">
                                            <p
                                                data-faq-answer
                                                className={`px-5 pb-5 pt-3 text-xs text-slate-500 leading-relaxed border-t border-slate-100 transition duration-300 motion-reduce:transition-none ${
                                                    isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                                                }`}
                                            >
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};
