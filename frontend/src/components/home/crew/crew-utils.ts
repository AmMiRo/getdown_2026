import katRoseProfile from 'assets/images/profiles/Kat_Rose.png';
import amosRoseProfile from 'assets/images/profiles/Amos_Rose.png';
import krystalWilkersonProfile from 'assets/images/profiles/Krystal_Wilkerson.png';
import adamWilkersonProfile from 'assets/images/profiles/Adam_Wilkerson.png';
import jennySowdenProfile from 'assets/images/profiles/Jenny_Sowden.png';
import timOneilProfile from 'assets/images/profiles/Tim_ONeill.png';
import cyleDixonProfile from 'assets/images/profiles/Cyle_Dixon.png';
import jaeWilsonProfile from 'assets/images/profiles/Jae_Wilson.png';
import freemanBaconProfile from 'assets/images/profiles/Freeman_Bacon.png';

// ─── Types ───────────────────────────────────────────────────────────────────
export interface CrewProfile {
    name: string;
    profileImg: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────
export const ORGANIZER_PROFILES: CrewProfile[] = [
    {
        name: 'Kat Rose',
        profileImg: katRoseProfile,
    },
    {
        name: 'Amos Rose',
        profileImg: amosRoseProfile,
    },
    {
        name: 'Freeman Bacon',
        profileImg: freemanBaconProfile,
    },
];

export const INSTRUCTOR_PROFILES: CrewProfile[] = [
    {
        name: 'Krystal Wilkerson',
        profileImg: krystalWilkersonProfile,
    },
    {
        name: 'Adam Wilkerson',
        profileImg: adamWilkersonProfile,
    },
    {
        name: 'Jenny Sowden',
        profileImg: jennySowdenProfile,
    },
    {
        name: "Tim O'Neil",
        profileImg: timOneilProfile,
    },
    {
        name: 'Cyle Dixon',
        profileImg: cyleDixonProfile,
    },
    {
        name: 'Jae Wilson',
        profileImg: jaeWilsonProfile,
    },
];
