import type { ReactNode } from 'react';
import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Comp {
    name: string;
    prelims: string;
    finals: string;
    description: ReactNode;
}

// ─── Styled Components ────────────────────────────────────────────────────────

const CompDescription = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    line-height: 2.25rem;
    margin-top: 1.8rem;
    text-align: left;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const THE_SHOWDOWN: Comp = {
    name: 'The Showdown',
    prelims: 'Saturday 5:00 pm - 6:30 pm',
    finals: 'Saturday 11:30(ish) pm',
    description: (
        <>
            <CompDescription>
                Think you and your partner have what it takes? The Showdown is The Get Down's
                signature strictly competition, where dancers register and compete as a partnership.
                Bring the best you and your partner have, get on the floor, and throw down.
            </CompDescription>
            <CompDescription>
                Prelims will take place Saturday afternoon following classes, with Finals bringing
                the heat during the Saturday night dance.
            </CompDescription>
        </>
    ),
};

const THE_MIXER: Comp = {
    name: 'The Mixer',
    prelims: 'Saturday 5:00 pm - 6:30 pm',
    finals: 'Saturday 9:45(ish) pm',
    description: (
        <>
            <CompDescription>
                Ready to let a little chaos work in your favor? The Mixer is The Get Down's mix and
                match competition, where dancers register as individuals and let the magic happen
                from there. You will be paired with a series of random partners to a random song, so
                bring your adaptability, your connection, and your best self to the floor and see
                what unfolds.
            </CompDescription>
            <CompDescription>
                Prelims will take place Saturday afternoon following classes, with Finals bringing
                the energy during the Saturday night dance.
            </CompDescription>
        </>
    ),
};

export const COMPS: Comp[] = [THE_SHOWDOWN, THE_MIXER];
