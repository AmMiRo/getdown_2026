// ─── Types ───────────────────────────────────────────────────────────────────

export interface PartyData {
    day: string;
    theme: string;
    time: string;
    location: string;
    music: string;
    descriptions: string[];
    dress: boolean;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const PARTIES: PartyData[] = [
    {
        day: 'FRIDAY',
        theme: 'Mile High Blues Farewell',
        time: '7:30pm - 2am',
        location: 'The Avalon Ballroom',
        music: 'Live music by Rex Peoples & XFactr!',
        descriptions: [
            'Mile High Blues has been a hugely impactful event in the Colorado Blues dancing community for over 15 years. Help us celebrate the close to one chapter as we launch into the inaugural weekend of The Get Down.',
            "7:30 - 8 pm Intro Lesson: Join us in this beginner friendly lesson designed to teach you how to express the music through your dancing. You'll learn how to confidently express your dance skills, connect with others, and walk away with a few moves for the social dance floor.",
            "8 - 9 pm Welcom Party: Kick off the weekend by connecting with old friends, meeting new ones, and celebrating the community that has made Mile High Blues so special. Through storytelling, playful group activities, rhythm, movement, and shared reflection, we'll honor the memories we've created together while welcoming everyone - whether this is your first event or you've been dancing with us for years.",
            'All levels of dancers and non-dancers are encouraged to join. Come as you are, bring your curiosity, and help us say farewell to Mile High Blues and hello to The Get Down!',
        ],
        dress: false,
    },
    {
        day: 'SATURDAY',
        theme: 'The Shindig',
        time: '8:30pm - 2am',
        location: 'The Avalon Ballroom',
        music: 'Music from our featured DJs!',
        descriptions: [
            'Show up with your funky formal fits, your grooviest moves, and join us for the biggest blowout of the weekend.',
            'Come ready to cheer on your finalists for The Mixer and Showdown Competitions!',
        ],
        dress: true,
    },
    {
        day: 'SUNDAY',
        theme: 'Club Juke',
        time: '8:30pm - ??:??',
        location: 'The Avalon Ballroom',
        music: 'Live music by Nic Clark!',
        descriptions: [
            "Sunday night we'll be winding down the weekend in our best juke joint vibe. Take an outfit hint from Sinners (the movie) and we'll see you at the juke.",
        ],
        dress: true,
    },
];
