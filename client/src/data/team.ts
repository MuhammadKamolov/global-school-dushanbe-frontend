/**
 * Фотографии команды по порядку людей в переводах (teachers.people): директор и четыре учителя.
 * Один список на оба места, где показана команда: главная страница и «О нас».
 *
 * Портрет вертикальный, 3:4 (900×1200). Человек стоит правее середины (лицо на 58% ширины):
 * слева вверху место под логотип. Синий фон с большим щитом и затемнение внизу уже есть
 * в самой картинке, а логотип (TEAM_LOGO) кладётся поверх.
 * Если фотографии нет (undefined), на главной показываются инициалы.
 */
export const TEAM_PHOTOS: (string | undefined)[] = [
    '/images/teachers/director.webp',
    '/images/teachers/teacher-4.webp',
    '/images/teachers/teacher-1.webp',
    '/images/teachers/teacher-2.webp',
    '/images/teachers/teacher-3.webp',
];

/** Логотип для угла фотографии: щит, под ним GLOBAL и «— SCHOOL —». Размер файла 600×560. */
export const TEAM_LOGO = '/images/logo-lockup-white.webp';
