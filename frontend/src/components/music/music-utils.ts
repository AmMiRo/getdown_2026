import rexPeoples from 'assets/images/musicians/rex_peoples.jpg';
import nicClark from 'assets/images/musicians/nic_clark.jpg';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MusicianProfile {
    name: string;
    img: string;
    altText: string;
    bio: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const MUSICIAN_PROFILES: MusicianProfile[] = [
    {
        name: 'Rex Peoples',
        img: rexPeoples,
        altText: 'Image of Rex Peoples singing into a microphone',
        bio: 'Get ready to Dance, Sing and Shout!  Rex Peoples delivers a high-energy R&B, Soul and Blues performance that will have you dancing in the streets and begging for more.  Rex is the 8x winner of best blues vocalist in Colorado.  Rex was the International Blues Competition Winner for the State of Colorado. His original album called Fried Food, Hard Liquor was a top 3 Blues album for 12 months running.  Come join the celebration!',
    },
    {
        name: 'Nic Clark',
        img: nicClark,
        altText: 'Image of Nic Clark holding a guitar and harmonica, smiling at the camera',
        bio: 'Nic Clark is a singer/songwriter and multi-instrumentalist from Denver, CO. First gaining recognition as a world class harmonica player while in his early teens, Nic has since developed his own presence as a guitarist as well as a vocalist. His early influences included artists like Taj Mahal, Jimmy Reed, Anders Osborne, and Billy Bragg.',
    },
];
