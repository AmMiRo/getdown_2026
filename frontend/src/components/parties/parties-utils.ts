// ─── Types ───────────────────────────────────────────────────────────────────

export interface PartyData {
    day: string;
    theme: string;
    time: string;
    location: string;
    music: string;
    description: string;
    additionalDescription?: string;
    dress: boolean;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const PARTIES: PartyData[] = [
    {
        day: 'FRIDAY',
        theme: 'Mile High Blues Farewell',
        time: '8:30pm - 2am',
        location: 'The Avalon Ballroom',
        music: 'Live music by Rex Peoples & XFactr!',
        description:
            'Mile High Blues has been a hugely impactful event in the Colorado Blues dancing community for over 15 years. Help us celebrate the close to one chapter as we launch into the inaugural weekend of The Get Down.',
        dress: false,
    },
    {
        day: 'SATURDAY',
        theme: 'The Shindig',
        time: '8:30pm - 2am',
        location: 'The Avalon Ballroom',
        music: 'Music from our featured DJs!',
        description:
            'Show up with your funky formal fits, your grooviest moves, and join us for the biggest blowout of the weekend.',
        additionalDescription:
            'Come ready to cheer on your finalists for The Mixer and Showdown Competitions!',
        dress: true,
    },
    {
        day: 'SUNDAY',
        theme: 'Club Juke',
        time: '8:30pm - ??:??',
        location: 'The Avalon Ballroom',
        music: 'Live music by Nic Clark!',
        description:
            "Sunday night we'll be winding down the weekend in our best juke joint vibe. Take an outfit hint from Sinners (the movie) and we'll see you at the juke.",
        dress: true,
    },
];
