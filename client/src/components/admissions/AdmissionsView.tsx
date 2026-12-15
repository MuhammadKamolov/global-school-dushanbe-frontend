import { useState } from 'react';
import { HelpCircle, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AdmissionsViewProps {
    onOpenInquiryModal: () => void;
}

export const AdmissionsView = ({ onOpenInquiryModal }: AdmissionsViewProps) => {
    const { t } = useTranslation();
    const steps = t('admissions.steps', { returnObjects: true });
    const standards = t('admissions.standards', { returnObjects: true });
    const faqs = t('admissions.faqs', { returnObjects: true });

    // номер открытого вопроса; по индексу, чтобы он не закрывался при смене языка
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaqIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="py-12 sm:py-16 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-school-navy text-white rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden shadow-xl">
                    <div
                        aria-hidden="true"
                        className="absolute top-0 right-0 w-96 h-96 bg-school-ice/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"
                    />

                    <div className="relative z-10 max-w-2xl">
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
                            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer whitespace-nowrap"
                        >
                            <span>{t('admissions.cta')}</span>
                            <ArrowRight size={14} className="shrink-0" />
                        </button>
                    </div>
                </div>

                <div className="mb-16">
                    <div className="mb-8">
                        <span className="text-xs font-bold tracking-widest text-school-terracotta uppercase">
                            {t('admissions.processLabel')}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-school-navy tracking-tight mt-1">
                            {t('admissions.processTitle')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 mb-16 shadow-xs">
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
                    <div className="text-center mb-8">
                        <div className="w-10 h-10 bg-amber-50 text-school-terracotta rounded-xl flex items-center justify-center mx-auto mb-2">
                            <HelpCircle size={20} aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl font-black text-school-navy tracking-tight">
                            {t('admissions.faqTitle')}
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                            {t('admissions.faqLead')}
                        </p>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaqIndex === index;
                            return (
                                <div
                                    key={faq.question}
                                    className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs transition-all"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={isOpen}
                                        className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                                    >
                                        <span className="text-xs sm:text-sm font-bold text-school-navy">
                                            {faq.question}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                                                isOpen ? 'rotate-180 text-school-terracotta' : ''
                                            }`}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    {/* Закрытый ответ спрятан, а не удалён: так его текст видит Google */}
                                    <div
                                        hidden={!isOpen}
                                        className="px-5 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100"
                                    >
                                        {faq.answer}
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
