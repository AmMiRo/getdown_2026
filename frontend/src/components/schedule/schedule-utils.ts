// ─── Types ───────────────────────────────────────────────────────────────────

export interface DayOverview {
    title: string;
    texts: (string | TextLink)[];
    subtext?: string;
}

export interface TextLink {
    text: string;
    link: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const EVENT_SCHEDULE: DayOverview[] = [
    {
        title: 'THURSDAY 7/23',
        texts: [
            'Evening: Pre-game at ',
            {
                text: "Shimmy Shakin' Blues",
                link: 'https://www.facebook.com/p/Shimmy-Shakin-Blues-100087825494177/',
            },
            'The Pearl - Denver, CO',
        ],
        subtext: '(not included with TGD registration)',
    },
    {
        title: 'FRIDAY 7/24',
        texts: [
            'Evening: ',
            {
                text: 'Mile High Blues Farewell',
                link: 'https://www.milehighblues.com/',
            },
            'The Avalon Ballroom - Boulder, CO',
        ],
    },
    {
        title: 'SATURDAY 7/25',
        texts: [
            'Daytime: Git Gud Workshops',
            'Evening: The Get Down',
            'The Avalon Ballroom - Boulder, CO',
        ],
    },
    {
        title: 'SUNDAY 7/26',
        texts: [
            'Daytime: Git Gud Workshops',
            'Evening: The Get Down',
            'The Avalon Ballroom (probably) - Boulder, CO',
        ],
    },
    {
        title: 'MONDAY 7/27',
        texts: [
            'Evening: After party at ',
            {
                text: 'Mojo Mondays',
                link: 'https://linktr.ee/the.triplestep',
            },
            '11th Ave Hostel - Denver, CO',
        ],
        subtext: '(not included with TGD registration)',
    },
];
