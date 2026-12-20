import type { CSSProperties } from 'react';

/*
 * Маленькая спираль ДНК, которая пробегает под логотипом слева направо, когда сайт
 * открывается, и по дороге крутится. Сам логотип в это время проявляется слева направо.
 *
 * Спираль — это ряд пар точек. В каждой паре точки ходят вверх-вниз навстречу друг другу,
 * а каждая следующая пара чуть отстаёт от предыдущей: получается закрученная лесенка.
 * Скрипта нет, всё движение описано в CSS (.logo-dna в index.css).
 */

/** Сколько пар точек в спирали. */
const PAIRS = 7;

export const LogoDna = () => (
    <span aria-hidden="true" className="logo-dna">
        <span className="logo-dna-helix">
            {Array.from({ length: PAIRS }, (_, index) => (
                <span key={index} style={{ '--i': index } as CSSProperties}>
                    <i />
                    <b />
                    <b />
                </span>
            ))}
        </span>
    </span>
);
