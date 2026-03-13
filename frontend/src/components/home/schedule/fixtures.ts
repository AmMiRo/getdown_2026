export interface Day {
    title: string;
    texts: (string | Link)[];
    subtext?: string;
}

export interface Link {
    text: string;
    link: string;
}

export const schedule: Day[] = [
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
        texts: ['Evening: The Get Down', 'The Avalon Ballroom - Boulder, CO'],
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
