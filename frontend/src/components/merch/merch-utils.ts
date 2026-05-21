import patchYear from 'assets/images/merch/tgd_patch_year.png';
import patchLogo from 'assets/images/merch/tgd_patch_logo.png';
import jacketBack from 'assets/images/merch/tgd_jacket_back.png';
import jacketFront from 'assets/images/merch/tgd_jacket_front.png';
import flask from 'assets/images/merch/tgd_flask.png';
import tieClip from 'assets/images/merch/tgd_tie_clip.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MerchItemData {
    title: string;
    subtitle?: string;
    imgs: string[];
    imgDescription: string;
    price: string;
    description: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const MERCH_LIST: MerchItemData[] = [
    {
        title: 'Patch: 2026 Commemorative Patch',
        subtitle: 'Already included with Whole Shabang Pass purchases',
        imgs: [patchYear],
        imgDescription:
            'an embroidered patch featuring a spinning record with The Get Down and 2026 at the edges of the record',
        price: '$9',
        description:
            '3.5"w x 3.5" h embroidered patch with adhesive backing. The Get Down\'s 2026 Year Patch!',
    },
    {
        title: 'Patch: The Get Down Logo',
        subtitle: 'Bomber jackeets come with a logo patch included.',
        imgs: [patchLogo],
        imgDescription: "an embroidered patch featuring The Get Down's logo",
        price: '$9',
        description: '4"w x 2"h ─ embroidered patch with adhesive backing.',
    },
    {
        title: 'The Get Down Bomber/Patch Jacket',
        subtitle:
            'Please consult sizing chart on The Get Down website before order (sizes run very small).',
        imgs: [jacketFront, jacketBack],
        imgDescription:
            "a navy blue bomber style jacket with The Get Down's logo embroidered over the left breast",
        price: '$120',
        description:
            'Give your dance event patches a proper home on this melton wool blend jacket. 3/4 zip out lining.',
    },
    {
        title: 'The Get Down Flask',
        imgs: [flask],
        imgDescription:
            'a blue hip flask featuring an image of a spinning record with The Get Down at the edge of the record',
        price: '$30',
        description: "6oz stainless steel flask ─ y'know, for all your partying needs",
    },
    {
        title: 'The Get Down Tie Clip',
        imgs: [tieClip],
        imgDescription:
            'a silver colored tie clip featuring an enamel spinning record logo for The Get Down',
        price: '$12',
        description: 'party in confidence ─ with your tie in place.',
    },
];
