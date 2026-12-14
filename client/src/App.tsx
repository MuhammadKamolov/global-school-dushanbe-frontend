import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { EducationStages } from './components/home/EducationStages';
import { BentoGrid } from './components/home/BentoGrid';
import { AuthModal } from './components/modals/AuthModal';
import { AboutView } from './components/about/AboutView';
import { EducationView, type EducationStageKey } from './components/education/EducationView';
import { AdmissionsView } from './components/admissions/AdmissionsView';
import { NewspaperView } from './components/newspaper/NewspaperView';
import { LeaderboardView } from './components/leaderboard/LeaderboardView';
import { ElectionsView } from './components/elections/ElectionsView';
import { StudentPortalView } from './components/portal/StudentPortalView';
import type { TabType } from './types';
import { AdminPortalView } from './components/admin/AdminPortalView';

// Форма заявки тянет за собой справочник телефонных номеров всех стран.
// Грузим её отдельным файлом и только когда она понадобилась, чтобы сайт открывался быстро.
const loadInquiryModal = () => import('./components/modals/InquiryModal');
const InquiryModal = lazy(() =>
    loadInquiryModal().then(module => ({ default: module.InquiryModal }))
);

function MainLayout() {
    const [currentTab, setCurrentTab] = useState<TabType>('home');
    const [selectedEducationStage, setSelectedEducationStage] =
        useState<EducationStageKey>('kindergarten');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const closeModal = useCallback(() => setIsModalOpen(false), []);

    useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);

        // Пока человек читает страницу, тихо подгружаем форму: к нажатию на кнопку она уже готова.
        const timer = window.setTimeout(() => void loadInquiryModal(), 2000);
        return () => window.clearTimeout(timer);
    }, []);

    const handleNavigate = (tab: TabType) => {
        setCurrentTab(tab);
        requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    };

    const handleSelectProgram = (stage: EducationStageKey) => {
        setSelectedEducationStage(stage);
        setCurrentTab('education');

        setTimeout(() => {
            const targetEl = document.getElementById('program-tabs');
            if (targetEl) {
                const headerOffset = 35;
                const top = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
                window.scrollTo({
                    top: Math.max(0, top),
                    behavior: 'smooth',
                });
            }
        }, 50);
    };

    const scrollToStages = () => {
        const section = document.getElementById('stages-section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen overflow-x-hidden bg-slate-50 flex flex-col font-sans">
            <Header
                currentTab={currentTab}
                setCurrentTab={handleNavigate}
                onOpenModal={() => setIsModalOpen(true)}
            />

            <main className="flex-1">
                {currentTab === 'home' && (
                    <>
                        <Hero
                            onOpenModal={() => setIsModalOpen(true)}
                            onExploreStages={scrollToStages}
                        />
                        <EducationStages onSelectProgram={handleSelectProgram} />
                        <BentoGrid />
                    </>
                )}

                {currentTab === 'about' && (
                    <AboutView
                        onNavigate={handleNavigate}
                        onOpenModal={() => setIsModalOpen(true)}
                    />
                )}

                {currentTab === 'education' && (
                    <EducationView
                        onNavigate={handleNavigate}
                        onOpenModal={() => setIsModalOpen(true)}
                        selectedStage={selectedEducationStage}
                        onSelectStage={setSelectedEducationStage}
                    />
                )}

                {currentTab === 'admissions' && (
                    <AdmissionsView onOpenInquiryModal={() => setIsModalOpen(true)} />
                )}

                {currentTab === 'newspaper' && <NewspaperView />}
                {currentTab === 'leaderboard' && <LeaderboardView />}
                {currentTab === 'elections' && <ElectionsView />}
                {currentTab === 'student-portal' && (
                    <StudentPortalView onNavigate={handleNavigate} />
                )}
                {currentTab === 'admin-portal' && <AdminPortalView />}
            </main>

            <Footer
                onNavigate={handleNavigate}
                onSelectProgram={handleSelectProgram}
                onOpenModal={() => setIsModalOpen(true)}
            />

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
