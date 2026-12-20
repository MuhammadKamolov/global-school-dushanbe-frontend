import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { TAB_PATHS } from '../routes';

export const NotFoundView = () => {
    const { t } = useTranslation();

    return (
        <div className="rise-group max-w-2xl mx-auto px-4 py-24 sm:py-32 text-center">
            <p className="text-5xl sm:text-6xl font-black text-school-terracotta">404</p>
            <h1 className="mt-4 text-2xl sm:text-4xl font-black text-school-navy tracking-tight">
                {t('notFound.title')}
            </h1>
            <p className="mt-3 text-sm text-slate-600">{t('notFound.text')}</p>
            <Link
                to={TAB_PATHS.home}
                className="mt-8 inline-flex px-6 py-3.5 bg-school-terracotta hover:bg-school-terracotta-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
            >
                {t('notFound.home')}
            </Link>
        </div>
    );
};
