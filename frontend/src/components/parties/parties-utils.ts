// ─── Types ───────────────────────────────────────────────────────────────────

export interface PartyData {
    day: string;
    theme: string;
    time: string;
    description: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const PARTIES: PartyData[] = [
    {
        day: 'FRIDAY',
        theme: 'Mile High Blues Farewell',
        time: '8:30pm - 2am (ish)',
        description:
            'Mile High Blues has been a hugely impactful event in the Colorado Blues dancing community for over 15 years. Help us celebrate the close to one chapter as we launch into the inaugural weekend of The Get Down.',
    },
    {
        day: 'SATURDAY',
        theme: 'The Shindig',
        time: '8:30pm - 2am (ish)',
        description:
            'Show up with your funky formal fits, your grooviest moves, and join us for the biggest blowout of the weekend.',
    },
    {
        day: 'SUNDAY',
        theme: 'Club Juke',
        time: '8:30pm - 2am (ish)',
        description:
            "Sunday night we'll be winding down the weekend in our best juke joint vibe. Take an outfit hint from Sinners (the movie) and we'll see you at the juke.",
    },
];
