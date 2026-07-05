import krystalWilkersonProfile from 'assets/images/profiles/Krystal_Wilkerson.png';
import adamWilkersonProfile from 'assets/images/profiles/Adam_Wilkerson.png';
import jennySowdenProfile from 'assets/images/profiles/Jenny_Sowden.png';
import timOneilProfile from 'assets/images/profiles/Tim_ONeill.png';
import jaeWilsonProfile from 'assets/images/profiles/Jae_Wilson.png';
import gwenBoneProfile from 'assets/images/profiles/Gwen_Bone.png';
import amosRoseProfile from 'assets/images/profiles/Amos_Rose.png';
import connieLoveProfile from 'assets/images/profiles/Connie_Love.png';
import cyleDixonProfile from 'assets/images/profiles/Cyle_Dixon.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ClassInfo {
    level: string;
    instructors: string;
    title: string;
}

export interface ClassDescription {
    title: string;
    instructors: string[];
    level: string;
    location: string;
    time: string;
    description: string;
}

export interface ScheduleRow {
    time: string;
    ballroom: ClassInfo;
    sodalHall: ClassInfo;
    bts: ClassInfo;
    northHall: ClassInfo;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const INSTRUCTOR_PROFILES_BY_NAME = {
    Krystal: {
        name: 'Krystal Wilkerson',
        profileImg: krystalWilkersonProfile,
    },
    Adam: {
        name: 'Adam Wilkerson',
        profileImg: adamWilkersonProfile,
    },
    Jenny: {
        name: 'Jenny Sowden',
        profileImg: jennySowdenProfile,
    },
    Tim: {
        name: "Tim O'Neil",
        profileImg: timOneilProfile,
    },
    Jae: {
        name: 'Jae Wilson',
        profileImg: jaeWilsonProfile,
    },
    Gwen: {
        name: 'Gwen Bone',
        profileImg: gwenBoneProfile,
    },
    Amos: {
        name: 'Amos Rose',
        profileImg: amosRoseProfile,
    },
    Connie: {
        name: 'Connie Love',
        profileImg: connieLoveProfile,
    },
    Cyle: {
        name: 'Cyle Dixon',
        profileImg: cyleDixonProfile,
    },
};

export const CLASS_DESCRIPTIONS: ClassDescription[] = [
    {
        level: '',
        location: 'Main Ballroom',
        time: 'Saturday 10:00 am - 11:15 am',
        title: 'Class Level 1 & 2 Auditions',
        instructors: ['Krystal', 'Adam', 'Jenny', 'Tim', 'Gwen', 'Amos'],
        description:
            'Placement into Level 1 and Level 2 classes requires an in-person audition on Saturday morning. Auditions will consist of dancing with instructors, who will use that time to determine class placements. Auditions will begin at 10:00 AM, and we ask that everyone planning to audition arrive on time so that everyone can participate. Final placements will be relative to the overall range of dancers in attendance.',
    },
    {
        level: 'All Levels',
        location: 'Main Ballroom',
        time: 'Saturday 11:15 am - 12:30 pm',
        title: 'The Official Get Down Line Dance!',
        instructors: ['Cyle'],
        description:
            'Join Cyle Dickson as he teaches the signature line dance for The Get Down. Drawing on his deep roots in Swing, Blues, and Soul dancing, Cyle will have you on your feet and ready to throw it down with the rest of the community all weekend long. Come learn it, own it, and bring it to the floor!',
    },
    {
        level: 'All Levels',
        location: 'Main Ballroom',
        time: 'Saturday 2:00 pm - 3:15 pm',
        title: 'Make Some Noise: Jam Circles and Community',
        instructors: ['Krystal', 'Adam', 'Connie', 'Cyle'],
        description:
            "Jam Circles have a magic to them. They root us deeply in an atmosphere of celebrations and collaboration. They're a long-standing part of black dance culture, and they're one of the best ways to celebrate our own and others' dancing all together. Come Jam with us!!!",
    },
    {
        level: 'Level 1',
        location: 'Boulder Tango Studio',
        time: 'Saturday 2:00 pm - 3:15 pm',
        title: 'Hit the Breaks',
        instructors: ['Gwen', 'Amos'],
        description:
            'The music is always talking. Are you listening? In this class we will give you the tools to catch and celebrate some of the most exciting moments in blues music. Walk away with a whole new way to interact with the music on the social floor.',
    },
    {
        level: 'Level 2',
        location: 'North Hall',
        time: 'Saturday 2:00 pm - 3:15 pm',
        title: 'Expect the UNexpected',
        instructors: ['Jenny', 'Tim'],
        description:
            'Expect the UNexpected. We will play with ways to change things up in a dance, surprise your partner and what to do when your partner surprises you. Ideas for Follows, Ideas for Leads, Ideas for Everybody! Use technique, timing and expression to have ease in the unexpected.',
    },
    {
        level: 'Level 1',
        location: 'Main Ballroom',
        time: 'Saturday 3:30 pm - 4:45 pm',
        title: 'The Secret Sauce',
        instructors: ['Gwen', 'Tim'],
        description:
            'Gwen and Tim will share with you their favorite, most useful, inspiring, moving, and enjoyable aspects of blues dance. This class is specially constructed to give you insight into how to give your best in a dance, how to enjoy your evening the most, and how to achieve your dancing goals. Expect to hear personal insights, to ask questions, to play some social dance games, listen to some great music, and to find your own secret sauce. This class is all about the love!',
    },
    {
        level: 'All Levels',
        location: 'Sodal Hall',
        time: 'Saturday 3:30 pm - 4:45 pm',
        title: 'Roots of the Groove: Afrofusion Meets Blues',
        instructors: ['Connie', 'Amos'],
        description:
            'Join Connie Love and Amos as they explore the powerful intersection of Afrofusion and blues dancing. Connie brings deep expertise in Afrofusion, and in this class she will guide you through understanding the groove of Afrobeat music, the grounded and earthy movement qualities that define Afrofusion, and how incorporating that timing and musicality can deepen and enrich your blues dancing. Come ready to feel the music from the ground up!',
    },
    {
        level: 'All Levels',
        location: 'Boulder Tango Studio',
        time: 'Saturday 3:30 pm - 4:45 pm',
        title: 'Dive Bar Dancing',
        instructors: ['Jenny', 'Jae'],
        description:
            "Let's get down at a dive bar. When we dance in a crowded space, we need fun floorcraft to keep the vibe. Honor your dance, your partner, the space, and let the music reset your night. You know, that dance - the one that gave you a second wind, or made you stay for 'one more song.'",
    },
    {
        level: 'Level 2',
        location: 'North Hall',
        time: 'Saturday 3:30 pm - 4:45 pm',
        title: "Them's the Rules",
        instructors: ['Krystal', 'Adam'],
        description:
            'Boy, have we got a dance game for you! The chaos goblin has arrived, so get ready to dive into the weird with us!',
    },
    {
        level: 'All Levels',
        location: 'Main Ballroom',
        time: 'Sunday 1:30 pm - 2:45 pm',
        title: 'Dance to Impress',
        instructors: ['Jenny', 'Tim'],
        description:
            "Big events bring amazing dancers and you probably want to dance with them. You should! Go ask! You don't need to be super advanced to impress your dance partner and have them looking for you on the floor. Let's get into Level Equalizer techniques, Polyrhythms, and movement ideas to find those incredible “WOW” moments with all the amazing people.",
    },
    {
        level: 'Level 1',
        location: 'Sodal Hall',
        time: 'Sunday 1:30 pm - 2:45 pm',
        title: 'Dangerous Fingers',
        instructors: ['Gwen', 'Amos'],
        description:
            'This one is going to be fun! Dive into the creative side of your dancing and get more out of what you already bring to the floor and get a fresh lens for everything new you learn. Come ready to play!',
    },
    {
        level: 'Level 2',
        location: 'North Hall',
        time: 'Sunday 1:30 pm - 2:45 pm',
        title: 'Flash & Trash',
        instructors: ['Krystal', 'Adam'],
        description:
            'Athleticism is a key part to Ephebism in blues dancing! Come explore how to keep yourself mobile and active while maintaining chill, and connect up with a partner to generate powerful, gushy moves!',
    },
    {
        level: 'Level 1',
        location: 'Main Ballroom',
        time: 'Sunday 3:00 pm - 4:15 pm',
        title: 'Push It Real Good',
        instructors: ['Krystal', 'Adam'],
        description:
            "Let's take a deep dive into enhancing compression and leverage to milk moments in the music. We'll explore the beat, finding ways to lag into it, and discovering when and how to push the beat musically. This class is focused on the lead-follow dynamics and how they intertwine with musicality in rhythms.",
    },
    {
        level: 'All Levels',
        location: 'Sodal Hall',
        time: 'Sunday 3:00 pm - 4:15 pm',
        title: 'Dancing at a Blues Festival',
        instructors: ['Jenny', 'Jae'],
        description:
            "Let's get down outside - the music, space, and energy introduce new challenges but also encourage novelty!  Let's build our toolkit for navigating live sets while inviting play with other partnerships or even a steal dance!  Although cutting in (steal dance) typically happens in a Birthday Jam, if we agree to it beforehand, multi-partnership dancing can add a fun element to the dance floor.",
    },
    {
        level: 'All Levels',
        location: 'Boulder Tango Studio',
        time: 'Sunday 3:00 pm - 4:15 pm',
        title: 'Together Alone: Dancing Solo With Others',
        instructors: ['Tim'],
        description:
            'Solo dancing in a crowded room is one of the biggest joys in blues dancing.  The interaction and inspiration we all get to share is really something special and can take on so many flavors and dynamics.  We are going to focus on feeling good, looking great, and playing nice with your fellow solo dancers to create those moments of ecstatic revelry and laughter when we pump each other up.',
    },
    {
        level: 'Level 2',
        location: 'North Hall',
        time: 'Sunday 3:00 pm - 4:15 pm',
        title: 'Coolness Up Close',
        instructors: ['Gwen', 'Amos'],
        description:
            "Close connection is not a place to rest. It is a place to be cool. We're bringing the heat to the embrace, exploring how close connection can be a space for creativity, expression, athleticism, and undeniable coolness. Cool time, not chill time.",
    },
    {
        level: 'All Levels',
        location: 'Main Ballroom',
        time: 'Sunday 4:30 pm - 5:45 pm',
        title: 'The Fast and the Furious',
        instructors: ['Gwen', 'Amos'],
        description:
            "Ready to turn it up? We're bringing some seriously exciting vocabulary to explore and play with energy and tempo on the dance floor. Leave knowing how to take any dance from a simmer to a full boil and everywhere in between!",
    },
    {
        level: 'Level 1',
        location: 'Boulder Tango Studio',
        time: 'Sunday 4:30 pm - 5:45 pm',
        title: 'Breaking the 4th Wall',
        instructors: ['Krystal', 'Adam'],
        description:
            'From playing an instrument in your living room with friends to a large amphitheater - Musicians are living and feeling people. In a small Juke Joint, that fact is even more apparent when you are dancing just a few feet away from them. In this class, we are going to focus on ways to build and explore that relationship and bring your musician into your dance.',
    },
    {
        level: 'Level 2',
        location: 'North Hall',
        time: 'Sunday 4:30 pm - 5:45 pm',
        title: 'Throw Down with Frame',
        instructors: ['Jenny', 'Tim'],
        description:
            "Let's use that Frame to Throw Down. The movements and opportunities in this class will come from the use of frame to make it happen and really feel where your partner is. Tim & Jenny love this style of expression together and are ready to share it with you.",
    },
    {
        level: '',
        location: 'Main Ballroom',
        time: 'Sunday 5:45 pm - 6:00 pm',
        title: 'The Wrap-Up',
        instructors: ['Krystal', 'Adam', 'Jenny', 'Tim', 'Jae', 'Gwen', 'Amos'],
        description:
            'Parting is such sweet sorrow, but the party is not over yet! Wrap-up the Git Gud workshops with us in true Get-Down style. It will be short, fun, and come with a little challenge to take into the final party of the evening. Just show up and see what happens.',
    },
];

export const SATURDAY_CLASSES: ScheduleRow[] = [
    {
        time: '10:00 am - 11:15 am',
        ballroom: {
            level: '',
            instructors: '',
            title: 'Class Level 1 & 2 Auditions',
        },
        sodalHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        bts: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        northHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
    },
    {
        time: '11:15 am - 12:30 pm',
        ballroom: {
            level: 'All Levels',
            instructors: 'Cyle',
            title: 'The Official Get Down Line Dance!',
        },
        sodalHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        bts: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        northHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
    },
    {
        time: '2:00 pm - 3:15 pm',
        ballroom: {
            level: 'All Levels',
            instructors: 'Krystal, Adam, Connie, & Cyle',
            title: 'Make Some Noise: Jam Circles and Community',
        },
        sodalHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        bts: {
            level: 'Level 1',
            instructors: 'Gwen & Amos',
            title: 'Hit the Breaks',
        },
        northHall: {
            level: 'Level 2',
            instructors: 'Jenny & Tim',
            title: 'Expect the UNexpected',
        },
    },
    {
        time: '3:30 pm - 4:45 pm',
        ballroom: {
            level: 'Level 1',
            instructors: 'Gwen & Tim',
            title: 'The Secret Sauce',
        },
        sodalHall: {
            level: 'All Levels',
            instructors: 'Connie & Amos',
            title: 'Roots of the Groove: Afrofusion Meets Blues',
        },
        bts: {
            level: 'All Levels',
            instructors: 'Jenny & Jae',
            title: 'Dive Bar Dancing',
        },
        northHall: {
            level: 'Level 2',
            instructors: 'Krystal & Adam',
            title: "Them's the Rules",
        },
    },
];

export const SUNDAY_CLASSES: ScheduleRow[] = [
    {
        time: '1:30 pm - 2:45 pm',
        ballroom: {
            level: 'All Levels',
            instructors: 'Jenny & Tim',
            title: 'Dance to Impress',
        },
        sodalHall: {
            level: 'Level 1',
            instructors: 'Gwen & Amos',
            title: 'Dangerous Fingers',
        },
        bts: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        northHall: {
            level: 'Level 2',
            instructors: 'Krystal & Adam',
            title: 'Flash & Trash',
        },
    },
    {
        time: '3:00 pm - 4:15 pm',
        ballroom: {
            level: 'Level 1',
            instructors: 'Krystal & Adam',
            title: 'Push It Real Good',
        },
        sodalHall: {
            level: 'All Levels',
            instructors: 'Jenny & Jae',
            title: 'Dancing at a Blues Festival',
        },
        bts: {
            level: 'All Levels',
            instructors: 'Tim',
            title: 'Together Alone: Dancing Solo With Others',
        },
        northHall: {
            level: 'Level 2',
            instructors: 'Gwen & Amos',
            title: 'Coolness Up Close',
        },
    },
    {
        time: '4:30 pm - 5:45 pm',
        ballroom: {
            level: 'All Levels',
            instructors: 'Gwen & Amos',
            title: 'The Fast and the Furious',
        },
        sodalHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        bts: {
            level: 'Level 1',
            instructors: 'Krystal & Adam',
            title: 'Breaking the 4th Wall',
        },
        northHall: {
            level: 'Level 2',
            instructors: 'Jenny & Tim',
            title: 'Throw Down with Frame',
        },
    },
    {
        time: '5:45 pm - 6:00 pm',
        ballroom: {
            level: '',
            instructors: 'Krystal, Adam, Jenny, Tim, Jae, Gwen, & Amos',
            title: 'The Wrap-Up',
        },
        sodalHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        bts: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
        northHall: {
            level: 'NO CLASS',
            instructors: '',
            title: '',
        },
    },
];
