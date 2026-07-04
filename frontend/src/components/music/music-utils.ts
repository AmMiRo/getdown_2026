import rexPeoples from 'assets/images/musicians/rex_peoples.jpg';
import nicClarkBand from 'assets/images/musicians/nic_clark_and_the_bunuels.png';

import vartanKhachaturovProfile from 'assets/images/profiles/Vartan_Khachaturov.png';
import rossBlytheProfile from 'assets/images/profiles/Ross_Blythe.png';
import marleeProfile from 'assets/images/profiles/Marlee.png';
import jeffSegalProfile from 'assets/images/profiles/Jeff_Segal.png';
import mirandaProfile from 'assets/images/profiles/Miranda.png';
import chrisWolfesmithProfile from 'assets/images/profiles/Chris_Wolfesmith.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MusicianProfile {
    name: string;
    url: string;
    img: string;
    altText: string;
    bio: string;
}

export interface DJProfile {
    name: string;
    profileImg: string;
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

export const DJ_PROFILES: DJProfile[] = [
    { name: 'Vartan Khachaturov', profileImg: vartanKhachaturovProfile },
    { name: 'Ross "2 Drinks" Blythe', profileImg: rossBlytheProfile },
    { name: 'Marlee', profileImg: marleeProfile },
    { name: 'Jeff Segal', profileImg: jeffSegalProfile },
    { name: 'Miranda', profileImg: mirandaProfile },
    { name: 'Chris Wolfesmith', profileImg: chrisWolfesmithProfile },
];
