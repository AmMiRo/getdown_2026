// ─── Types ───────────────────────────────────────────────────────────────────

export interface Pass {
    type: string[];
    price: string;
    description: string;
}

export interface PassList {
    title: string;
    passes: Pass[];
}

// ─── Constants ───────────────────────────────────────────────────────────────

const PASS_BUNDLES: PassList = {
    title: 'FULL PASSES + BUNDLES',
    passes: [
        {
            type: ['The Whole Shabang', '~ FLASH SALE ~', 'Available April 3-5'],
            price: '$205',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
        },
        {
            type: ['The Whole Shabang', '~ EARLY BIRD ~', 'Available through July 6'],
            price: '$265',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
        },
        {
            type: ['The Whole Shabang', '~ Standard Price ~'],
            price: '$295',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
        },
        {
            type: ['Party Animal', '(parties only)'],
            price: '$125',
            description:
                'For the latest nighters and laziest brunchers - this pass gets you in to the Friday, Saturday, and Sunday night parties. See details for individual parties below.',
        },
    ],
};

const PASS_PARTIES_A_LA_CARTE: PassList = {
    title: 'A LA CARTE - PARTIES',
    passes: [
        {
            type: ['Friday Evening Party', '~ Mile High Blues Farewell ~'],
            price: '$45',
            description:
                'Mile High has been a hugely impactful event in the Colorado Blues dancing community for over 15 years. Help us celebrate the close to one chapter as we launch into the inaugural weekend of The Get Down.',
        },
        {
            type: ['Saturday Evening Party', '~ The Shindig ~'],
            price: '$60',
            description:
                'Show up with your funky formal fits, your grooviest moves, and join us for the biggest blowout of the weekend.',
        },
        {
            type: ['Sunday Evening Party', '~ Club Juke ~'],
            price: '$40',
            description:
                "Sunday night we'll be winding down the weekend in our best juke joint vibe. Take an outfit hint from Sinners(the movie) and we'll see you at the juke.",
        },
    ],
};

const PASS_WORKSHOPS_A_LA_CARTE: PassList = {
    title: 'A LA CARTE - WORKSHOPS',
    passes: [
        {
            type: ['Saturday Day', '~ Git Gud Workshops ~'],
            price: '$100',
            description:
                '3 levels of classes to choose from over 6 hours of workshops, with rockstar instructors from right here in Colorado as well as across the country.',
        },
        {
            type: ['Sunday Day', '~ Git Gud Workshops ~'],
            price: '$80',
            description:
                '3 levels of classes to choose from during 5 hours of workshops, with rockstar instructors from right here in Colorado as well as across the country.',
        },
    ],
};

export const ALL_PASSES_LISTS: PassList[] = [
    PASS_BUNDLES,
    PASS_PARTIES_A_LA_CARTE,
    PASS_WORKSHOPS_A_LA_CARTE,
];
