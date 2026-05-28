import type { ReactNode } from 'react';
import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import patchYear from 'assets/images/merch/tgd_patch_year.png';
import patchLogo from 'assets/images/merch/tgd_patch_logo.png';
import jacketBack from 'assets/images/merch/tgd_jacket_back.png';
import jacketFront from 'assets/images/merch/tgd_jacket_front.png';
import flask from 'assets/images/merch/tgd_flask.png';
import tieClip from 'assets/images/merch/tgd_tie_clip.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MerchItemData {
    title: string;
    subtitle?: string | ReactNode;
    imgs: string[];
    imgDescription: string;
    price: string;
    description: string;
}

// ─── Styled Components ────────────────────────────────────────────────────────

const AnchorText = styled.a`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

export const MERCH_LIST: MerchItemData[] = [
    {
        title: 'Patch: 2026 Commemorative Patch - ',
        subtitle: 'Already included with Whole Shabang Pass purchases',
        imgs: [patchYear],
        imgDescription:
            'an embroidered patch featuring a spinning record with The Get Down and 2026 at the edges of the record',
        price: '$9',
        description:
            '3.5" x 3.5" embroidered patch with adhesive backing. The Get Down\'s 2026 Year Patch!',
    },
    {
        title: 'Patch: The Get Down Logo - ',
        subtitle: 'Bomber jackeets come with a logo patch included.',
        imgs: [patchLogo],
        imgDescription: "an embroidered patch featuring The Get Down's logo",
        price: '$9',
        description: '4" x 2" embroidered patch with adhesive backing.',
    },
    {
        title: 'The Get Down Bomber/Patch Jacket - ',
        subtitle: (
            <>
                Please consult the <AnchorText href="#sizing_chart"> sizing chart </AnchorText>{' '}
                before ordering.
            </>
        ),
        imgs: [jacketFront, jacketBack],
        imgDescription:
            "a navy blue bomber style jacket with The Get Down's logo embroidered over the left breast",
        price: '$120',
        description:
            'Give your dance event patches a proper home on this melton wool blend and leather jacket. 3/4 zip out lining.',
    },
    {
        title: 'The Get Down Flask - ',
        imgs: [flask],
        imgDescription:
            'a blue hip flask featuring an image of a spinning record with The Get Down at the edge of the record',
        price: '$30',
        description:
            "6oz stainless steel flask ─ y'know, for all your partying needs (Did we mention the venue is BYOB? 😉)",
    },
    {
        title: 'The Get Down Tie Clip - ',
        imgs: [tieClip],
        imgDescription:
            'a silver colored tie clip featuring an enamel spinning record logo for The Get Down',
        price: '$12',
        description: 'party in confidence ─ with your tie in place.',
    },
];
