import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { EducationStages } from './components/home/EducationStages';
import { BentoGrid } from './components/home/BentoGrid';
import { Teachers } from './components/home/Teachers';
import { startReveal } from './reveal';
import { AuthModal } from './components/modals/AuthModal';
import { AboutView } from './components/about/AboutView';
import { EducationView } from './components/education/EducationView';
import { AdmissionsView } from './components/admissions/AdmissionsView';
import { NotFoundView } from './components/NotFoundView';
import { FEATURES } from './config';
import { ALIASES, STAGE_KEYS, TAB_PATHS, stagePath, type LinkState } from './routes';
import { smoothScrollTo, topOf } from './scroll';
import { updateHead } from './seo';

// Форма заявки тянет за собой справочник телефонных номеров всех стран.
// Грузим её отдельным файлом и только когда она понадобилась, чтобы сайт открывался быстро.
const loadInquiryModal = () => import('./components/modals/InquiryModal');
const InquiryModal = lazy(() =>
    loadInquiryModal().then(module => ({ default: module.InquiryModal }))
);

// Разделы, которые ещё не готовы (см. FEATURES в config.ts). Посетители их код не скачивают.
const NewspaperView = lazy(() =>
    import('./components/newspaper/NewspaperView').then(m => ({ default: m.NewspaperView }))
);
const LeaderboardView = lazy(() =>
    import('./components/leaderboard/LeaderboardView').then(m => ({ default: m.LeaderboardView }))
);
const ElectionsView = lazy(() =>
    import('./components/elections/ElectionsView').then(m => ({ default: m.ElectionsView }))
);
const StudentPortalView = lazy(() =>
    import('./components/portal/StudentPortalView').then(m => ({ default: m.StudentPortalView }))
);
const AdminPortalView = lazy(() =>
    import('./components/admin/AdminPortalView').then(m => ({ default: m.AdminPortalView }))
);

const PROGRAM_TABS_OFFSET = 35;

/** После перехода по ссылке обновляет заголовок вкладки и прокрутку. */
const usePageChange = () => {
    const location = useLocation();
    const navigationType = useNavigationType();
    const previousPath = useRef(location.pathname);

    // Layout effect срабатывает до отрисовки: новая страница не мелькает на старом месте прокрутки
    useLayoutEffect(() => {
        updateHead(location.pathname);

        // POP — это первое открытие или кнопки «назад/вперёд»: место на странице помнит сам браузер
        if (navigationType === 'POP') return;

        const { scroll } = (location.state ?? {}) as LinkState;
        const isSamePage = previousPath.current === location.pathname;
        previousPath.current = location.pathname;
        if (scroll === 'keep') return;

        const tabs = scroll === 'programs' ? document.getElementById('program-tabs') : null;
        const top = tabs ? topOf(tabs, PROGRAM_TABS_OFFSET) : 0;

        // Из подвала до верха далеко. Страница всё равно уже другая, поэтому начинаем
        // на экран ниже цели и плавно доезжаем: быстро и без мелькания всей страницы
        const from = isSamePage
            ? window.scrollY
            : Math.min(window.scrollY, top + window.innerHeight);
        smoothScrollTo(top, from);
    }, [location, navigationType]);
};

function MainLayout() {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = useCallback(() => setIsModalOpen(true), []);
    const closeModal = useCallback(() => setIsModalOpen(false), []);

    usePageChange();

    // Блоки всех страниц и подвала плавно всплывают снизу, когда до них долистали
    const pageRef = useRef<HTMLDivElement>(null);
    useEffect(() => (pageRef.current ? startReveal(pageRef.current) : undefined), []);

    useEffect(() => {
        // Пока человек читает страницу, тихо подгружаем форму: к нажатию на кнопку она уже готова.
        const timer = window.setTimeout(() => void loadInquiryModal(), 2000);
        return () => window.clearTimeout(timer);
    }, []);

    const scrollToStages = () => {
        const section = document.getElementById('stages-section');
        if (section) smoothScrollTo(topOf(section));
    };

    return (
        <div
            ref={pageRef}
            className="min-h-screen overflow-x-hidden bg-slate-50 flex flex-col font-sans"
        >
            <Header onOpenModal={openModal} />

            <main className="flex-1">
                <Suspense fallback={null}>
                    <Routes>
                        <Route
                            path={TAB_PATHS.home}
                            element={
                                <>
                                    <Hero onOpenModal={openModal} onExploreStages={scrollToStages} />
                                    <EducationStages />
                                    <Teachers />
                                    <BentoGrid />
                                </>
                            }
                        />
                        <Route
                            path={TAB_PATHS.about}
                            element={<AboutView onOpenModal={openModal} />}
                        />
                        {ALIASES.map(({ from, to }) => (
                            <Route key={from} path={from} element={<Navigate to={to} replace />} />
                        ))}
                        {STAGE_KEYS.map(stage => (
                            <Route
                                key={stage}
                                path={stagePath(stage)}
                                element={
                                    <EducationView onOpenModal={openModal} selectedStage={stage} />
                                }
                            />
                        ))}
                        <Route
                            path={TAB_PATHS.admissions}
                            element={<AdmissionsView onOpenInquiryModal={openModal} />}
                        />

                        {FEATURES.community && (
                            <>
                                <Route path={TAB_PATHS.newspaper} element={<NewspaperView />} />
                                <Route path={TAB_PATHS.leaderboard} element={<LeaderboardView />} />
                                <Route path={TAB_PATHS.elections} element={<ElectionsView />} />
                            </>
                        )}
                        {FEATURES.cabinet && (
                            <>
                                <Route
                                    path={TAB_PATHS['student-portal']}
                                    element={
                                        <StudentPortalView
                                            onNavigate={tab => void navigate(TAB_PATHS[tab])}
                                        />
                                    }
                                />
                                <Route path={TAB_PATHS['admin-portal']} element={<AdminPortalView />} />
                            </>
                        )}

                        <Route path="*" element={<NotFoundView />} />
                    </Routes>
                </Suspense>
            </main>

            <Footer onOpenModal={openModal} />

            {isModalOpen && (
                <Suspense fallback={null}>
                    <InquiryModal onClose={closeModal} />
                </Suspense>
            )}
            <AuthModal />
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <MainLayout />
        </AuthProvider>
    );
}
