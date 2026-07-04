import katRoseProfile from 'assets/images/profiles/Kat_Rose.png';
import amosRoseProfile from 'assets/images/profiles/Amos_Rose.png';
import freemanBaconProfile from 'assets/images/profiles/Freeman_Bacon.png';
import elliStreiferProfile from 'assets/images/profiles/Elli_Streifer.png';
import emoryRoehrkasseProfile from 'assets/images/profiles/Emory_Roehrkasse.png';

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
    {
        name: 'Elli Streifer',
        profileImg: elliStreiferProfile,
    },
    {
        name: 'Emory Roehrkasse',
        profileImg: emoryRoehrkasseProfile,
    },
];
