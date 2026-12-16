import { useState, useEffect, type ComponentProps, type SyntheticEvent } from 'react';
import { X, CheckCircle2, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AM, AZ, BY, KG, KZ, MD, RU, TJ, TM, UZ } from 'country-flag-icons/react/3x2';
import type { Country, Flags, Value as PhoneValue } from 'react-phone-number-input';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input/core';
import enCountries from 'react-phone-number-input/locale/en';
import ruCountries from 'react-phone-number-input/locale/ru';
import 'react-phone-number-input/style.css';
import {
    createInquiry,
    InquiryError,
    type GradeCode,
    type InquiryErrorCode,
} from '../../api/inquiries';
import { CONTACTS, WHATSAPP_URL } from '../../config';
import { currentLanguage } from '../../i18n';
import type { Language } from '../../i18n/language';
import phoneMetadata from './phoneMetadata.json';

interface InquiryModalProps {
    onClose: () => void;
}

// На сервер уходит код, а не текст: он одинаковый на всех трёх языках сайта.
// Возраст в скобках берётся из programs.*.ages, поэтому в форме и на сайте он всегда один.
const GRADES: GradeCode[] = ['kindergarten', 'primary', 'middle', 'high'];

// Принимаем номера только стран СНГ. Порядок здесь — это порядок в списке формы.
// Тот же набор стран должен проверять и сервер.
// После изменения списка поправьте его и в scripts/phone-metadata.mjs и запустите pnpm phone-metadata.
const COUNTRIES: Country[] = ['TJ', 'RU', 'KZ', 'UZ', 'KG', 'TM', 'AZ', 'AM', 'BY', 'MD'];

// Флажки подключены по одному: так в сборку попадают десять картинок, а не двести пятьдесят.
const FLAGS: Flags = { TJ, RU, KZ, UZ, KG, TM, AZ, AM, BY, MD };

// Названия стран в списке. Основа — из библиотеки; несколько названий заменены на привычные,
// а таджикских в библиотеке нет совсем, поэтому они написаны здесь.
const METADATA = phoneMetadata as unknown as ComponentProps<typeof PhoneInput>['metadata'];

const COUNTRY_LABELS: Record<Language, typeof ruCountries> = {
    ru: { ...ruCountries, KG: 'Кыргызстан', TM: 'Туркменистан', MD: 'Молдова' },
    en: enCountries,
    tg: {
        ...ruCountries,
        TJ: 'Тоҷикистон',
        RU: 'Россия',
        KZ: 'Қазоқистон',
        UZ: 'Ӯзбекистон',
        KG: 'Қирғизистон',
        TM: 'Туркманистон',
        AZ: 'Озарбойҷон',
        AM: 'Арманистон',
        BY: 'Беларус',
        MD: 'Молдова',
    },
};

const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-school-navy focus:ring-1 focus:ring-school-navy transition-all';

const labelClass = 'block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5';

/**
 * Окно заявки. Родитель показывает его только пока оно открыто,
 * поэтому при каждом открытии форма начинается с чистого листа.
 */
export const InquiryModal = ({ onClose }: InquiryModalProps) => {
    const { t } = useTranslation();

    const [parentName, setParentName] = useState('');
    const [phone, setPhone] = useState<PhoneValue | undefined>();
    const [grade, setGrade] = useState<GradeCode>('kindergarten');

    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isPhoneInvalid, setIsPhoneInvalid] = useState(false);
    const [errorCode, setErrorCode] = useState<InquiryErrorCode | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        if (isLoading) return;

        const name = parentName.trim();
        if (!name) {
            setErrorCode('validation');
            return;
        }
        if (!phone || !isValidPhoneNumber(phone, METADATA)) {
            setIsPhoneInvalid(true);
            return;
        }

        setErrorCode(null);
        setIsLoading(true);

        try {
            await createInquiry({ parentName: name, phone, grade });
            setIsSubmitted(true);
        } catch (err) {
            setErrorCode(err instanceof InquiryError ? err.code : 'unknown');
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100 overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2 text-slate-400 hover:text-school-navy rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                    aria-label={t('inquiry.close')}
                >
                    <X size={20} aria-hidden="true" />
                </button>

                {isSubmitted ? (
                    <div className="py-8 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle2 size={36} aria-hidden="true" />
                        </div>
                        <h3
                            id="inquiry-title"
                            className="text-xl font-bold text-school-navy mb-2"
                        >
                            {t('inquiry.successTitle')}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mb-6 leading-relaxed">
                            {t('inquiry.successText')}
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-3 bg-school-navy hover:bg-school-navy-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                        >
                            {t('inquiry.successClose')}
                        </button>
                    </div>
                ) : (
                    <div>
                        <div className="text-center mb-6">
                            <span className="text-[11px] font-bold tracking-widest text-school-terracotta uppercase">
                                {t('inquiry.label')}
                            </span>
                            <h3
                                id="inquiry-title"
                                className="text-xl sm:text-2xl font-black text-school-navy tracking-tight leading-[1.15] mt-1"
                            >
                                {t('inquiry.title')}
                            </h3>
                            <p className="text-[11px] sm:text-xs text-slate-500 leading-[1.35] mt-1.5 max-w-xs mx-auto">
                                {t('inquiry.lead')}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="parentName" className={labelClass}>
                                    {t('inquiry.parentLabel')}
                                </label>
                                <input
                                    type="text"
                                    id="parentName"
                                    name="name"
                                    autoComplete="name"
                                    required
                                    maxLength={255}
                                    placeholder={t('inquiry.parentPlaceholder')}
                                    value={parentName}
                                    onChange={e => setParentName(e.target.value)}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className={labelClass}>
                                    {t('inquiry.phoneLabel')}
                                </label>
                                <PhoneInput
                                    id="phone"
                                    name="phone"
                                    autoComplete="tel"
                                    required
                                    international
                                    countryCallingCodeEditable={false}
                                    metadata={METADATA}
                                    defaultCountry="TJ"
                                    countries={COUNTRIES}
                                    countryOptionsOrder={COUNTRIES}
                                    addInternationalOption={false}
                                    flags={FLAGS}
                                    labels={COUNTRY_LABELS[currentLanguage()]}
                                    countrySelectProps={{ 'aria-label': t('inquiry.phoneCountry') }}
                                    value={phone}
                                    onChange={value => {
                                        setPhone(value);
                                        setIsPhoneInvalid(false);
                                    }}
                                    aria-invalid={isPhoneInvalid}
                                    aria-describedby={isPhoneInvalid ? 'phone-error' : undefined}
                                    className={`inquiry-phone ${isPhoneInvalid ? 'inquiry-phone--invalid' : ''}`}
                                />
                                {isPhoneInvalid && (
                                    <p id="phone-error" className="mt-1.5 text-[11px] text-red-600">
                                        {t('inquiry.phoneInvalid')}
                                    </p>
                                )}
                            </div>

                            <div className="pt-1">
                                <label htmlFor="grade" className={labelClass}>
                                    {t('inquiry.gradeLabel')}
                                </label>
                                <div className="relative">
                                    <select
                                        id="grade"
                                        value={grade}
                                        onChange={e => setGrade(e.target.value as GradeCode)}
                                        className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-white focus:outline-hidden focus:border-school-navy transition-all cursor-pointer"
                                    >
                                        {GRADES.map(code => (
                                            <option key={code} value={code}>
                                                {t(`inquiry.grades.${code}`)} ({t(`programs.${code}.ages`)})
                                            </option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-400">
                                        <ChevronDown size={15} aria-hidden="true" />
                                    </div>
                                </div>
                            </div>

                            {errorCode && (
                                <p
                                    role="alert"
                                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 leading-snug"
                                >
                                    {t(`inquiry.errors.${errorCode}`)}
                                </p>
                            )}

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover disabled:bg-slate-300 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-orange-500/20 cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <span>
                                        {isLoading ? t('inquiry.sending') : t('inquiry.submit')}
                                    </span>
                                </button>
                            </div>

                            <p className="text-[10px] text-center text-slate-400 mt-2">
                                {t('inquiry.consent')}
                            </p>

                            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                                <span>{t('inquiry.messengers')}</span>
                                <a
                                    href={CONTACTS.telegramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold text-school-navy hover:text-school-terracotta underline underline-offset-2 transition-colors"
                                >
                                    Telegram
                                </a>
                                {WHATSAPP_URL && (
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-school-navy hover:text-school-terracotta underline underline-offset-2 transition-colors"
                                    >
                                        WhatsApp
                                    </a>
                                )}
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};
