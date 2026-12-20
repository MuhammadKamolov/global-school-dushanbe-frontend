import type { EducationStageKey } from './components/education/EducationView';
import type { TabType } from './types';

export const STAGE_KEYS: EducationStageKey[] = [
    'kindergarten',
    'primary',
    'middle',
    'high',
    'cambridge',
];

export const stagePath = (stage: EducationStageKey) => `/education/${stage}`;

/** Адрес каждого раздела без языка. Язык (/tj, /en) роутер подставляет сам через basename. */
export const TAB_PATHS: Record<TabType, string> = {
    home: '/',
    about: '/about',
    education: stagePath('kindergarten'),
    admissions: '/admissions',
    newspaper: '/newspaper',
    leaderboard: '/leaderboard',
    elections: '/elections',
    'student-portal': '/student',
    'admin-portal': '/admin',
};

/** Запасные адреса: открывают ту же страницу и сразу меняются на основной адрес. */
export const ALIASES: { from: string; to: string }[] = [
    { from: '/home', to: TAB_PATHS.home },
    { from: '/education', to: TAB_PATHS.education },
];

/** Страницы, которые должен знать Google. У каждой свои тексты в переводах: meta.pages.*. */
export type PageId = 'home' | 'about' | 'admissions' | EducationStageKey;

export const PAGES: { id: PageId; path: string }[] = [
    { id: 'home', path: TAB_PATHS.home },
    { id: 'about', path: TAB_PATHS.about },
    ...STAGE_KEYS.map(stage => ({ id: stage, path: stagePath(stage) })),
    { id: 'admissions', path: TAB_PATHS.admissions },
];

/** «/about/» и «/about» — одна и та же страница. */
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

export const findPage = (path: string) =>
    PAGES.find(page => page.path === normalizePath(path));

/** Что сделать с прокруткой после перехода. По умолчанию — наверх страницы. */
export interface LinkState {
    scroll?: 'programs' | 'keep';
}
