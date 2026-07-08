import rexPeoples from 'assets/images/musicians/rex_peoples.jpg';
import nicClarkBand from 'assets/images/musicians/nic_clark_and_the_bunuels.png';

import vartanKhachaturovProfile from 'assets/images/profiles/Vartan_Khachaturov.png';
import rossBlytheProfile from 'assets/images/profiles/Ross_Blythe.png';
import marleeProfile from 'assets/images/profiles/Marlee.png';
import jeffSegalProfile from 'assets/images/profiles/Jeff_Segal.png';
import mirandaProfile from 'assets/images/profiles/Miranda.png';
import chrisWolfesmithProfile from 'assets/images/profiles/Chris_Wolfesmith.png';

import { type ProfileData } from 'components/Profile';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MusicianProfile {
    name: string;
    url: string;
    img: string;
    altText: string;
    bio: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const MUSICIAN_PROFILES: MusicianProfile[] = [
    {
        name: 'Rex Peoples & XFactr',
        url: 'https://www.rexpeoples.com/',
        img: rexPeoples,
        altText: 'Image of Rex Peoples singing into a microphone',
        bio: 'Get ready to Dance, Sing and Shout!  Rex Peoples delivers a high-energy R&B, Soul and Blues performance that will have you dancing in the streets and begging for more.  Rex is the 8x winner of best blues vocalist in Colorado.  Rex was the International Blues Competition Winner for the State of Colorado. His original album called Fried Food, Hard Liquor was a top 3 Blues album for 12 months running.  Come join the celebration!',
    },
    {
        name: 'Nic Clark & The Buñuels',
        url: 'https://www.instagram.com/nicclarkmusic/',
        img: nicClarkBand,
        altText: 'Image of Nic Clark holding a guitar and harmonica, smiling at the camera',
        bio: 'Nic Clark is a singer/songwriter and multi-instrumentalist from Denver, CO. First gaining recognition as a world class harmonica player while in his early teens, Nic has since developed his own presence as a guitarist as well as a vocalist. His early influences included artists like Taj Mahal, Jimmy Reed, Anders Osborne, and Billy Bragg.',
    },
];

const vartanKhachaturovBio =
    'Vartan has been dancing, DJing, teaching, and organizing long enough to have endured second and third burnouts. as a DJ, he is the undisputed king of the slow jam and the relaxed babymaker, offering hot takes and pure vibes.';
const rossBlytheBio =
    "Ross Blythe (Santa Fe) thinks music is great, and that you should dance to it. Often, he'll be dancing in his seat while selecting the next song. Slide some bourbon over and chat with him about what's playing!";
const marleeBio =
    "Marlee Litzinger started dancing at a young age, studying ballet, tap, jazz, and modern before getting hooked on blues dancing in 2014. Since joining the social dance community, she has been teaching, DJing, and organizing blues throughout California. As a DJ, you can find her jamming out to all things groovy (especially if there's some brass).";
const jeffSegalBio =
    'Jeff Segal has been DJing for dancers for 20 years. He is driven by a deep love of the diverse sounds of blues music and the joy of a full and hopping dance floor. He enjoys keeping people dancing into the wee hours of the morning, and sharing his love of blues artists of all stripes. ';
const mirandaBio =
    "Get ready for a magical journey through styles, rhythms, and energy. Miranda has a knack for finding the feeling of the room and plays to it as if it was tailored for each dancer, and she can't wait to do the same for you. ";
const chrisWolfesmithBio =
    "Chris has been around music and dancing of one kind or another in one form or another his entire life and loves nothing more than sharing his passion for it with others. No matter when, no matter where, and no matter what he's playing, you'll want to be there with your dance shoes on. He really can't wait for this weekend and is excited to be part of the The Get Down team this year.";

export const DJ_PROFILES: ProfileData[] = [
    { name: 'Vartan Khachaturov', profileImg: vartanKhachaturovProfile, bio: vartanKhachaturovBio },
    { name: 'Ross "2 Drinks" Blythe', profileImg: rossBlytheProfile, bio: rossBlytheBio },
    { name: 'Marlee', profileImg: marleeProfile, bio: marleeBio },
    { name: 'Jeff Segal', profileImg: jeffSegalProfile, bio: jeffSegalBio },
    { name: 'Miranda', profileImg: mirandaProfile, bio: mirandaBio },
    { name: 'Chris Wolfesmith', profileImg: chrisWolfesmithProfile, bio: chrisWolfesmithBio },
];
