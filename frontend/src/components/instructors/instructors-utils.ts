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

export interface InstructorProfile {
    name: string;
    profileImg: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const INSTRUCTOR_PROFILES: InstructorProfile[] = [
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
        name: 'Jae Wilson',
        profileImg: jaeWilsonProfile,
    },
    {
        name: 'Gwen Bone',
        profileImg: gwenBoneProfile,
    },
    {
        name: 'Amos Rose',
        profileImg: amosRoseProfile,
    },
    {
        name: 'Connie Love',
        profileImg: connieLoveProfile,
    },
    {
        name: 'Cyle Dixon',
        profileImg: cyleDixonProfile,
    },
];
