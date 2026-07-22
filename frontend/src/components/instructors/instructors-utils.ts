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
    bio: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const krystalWilkersonBio =
    "Krystal loves living in Huntsville, Alabama with Adam and their greyhounds. She's been partner dancing various styles since 2007; Blues stole her heart, however, in 2010, and has never let go. She has an uncanny energy and enthusiasm for blues music and dancing, and she brings her passion for connection into all of her dancing and instruction. Her love of the dance is contagious, and she believes in injecting fun into all of her classes.";

const adamWilkersonBio =
    "Adam hails from Huntsville, Alabama, but he's originally from Mississippi. He strongly believes in teaching the context and history of the music and the dance, focusing on research in the Mississippi Delta in his spare time. His analytical approach to connection and value for intuition in dance provides a unique classroom environment that promotes self-awareness and improvement beyond the classroom.";

const jennySowdenBio =
    "Jenny Sowden (she/they) is a multi award winning, full-time, international dance instructor based in NYC where she's the founder of Brooklyn Swings (Swing & Blues dance school). She's trained and taught dance for over 30 years, with training in 34 styles of movement. Find Jenny DJing, Leading, Following, Organizing, with a whiskey or at JennySowden.com";

const timOneillBio =
    "Tim O'Neill started dancing in 1997 and couldn't stop! He has studied and taught Blues, Lindy, Ballroom, and Argentine Tango and has written two academic theses for a Masters in Sociology on social dynamics and body language observed in dance venues. Since 2009 he has trained and taught at the biggest Blues Dance events in the world and has over a dozen Blues competition titles to his name. Tim believes the best way to dance is to have fun, and learning dance enhances that ability. When taking Tim's classes expect to laugh, have fun, be entertained, and learn—a lot. And be sure to ask him to dance!";

const JaeWilsonBio =
    'Denver based Jae Wilson, travels by van to festivals and dive bars alike, focused on honing his craft and sharing his love of blues music and dance.';

const gwenBoneBio =
    'Get ready to dance with Gwen!\n\nWith over a decade in blues scenes from Boston to San Francisco, Gwen brings sharp musicality, inventive movement, and playful partnership to the floor. Known for throwing down surprising moves and inspiring dancers to find their own voice, her classes will challenge you, excite you, and get you moving in new ways.\n\nCome ready to experiment, connect, and dance.';

const amosRoseBio =
    "With 20 years of blues dancing under his belt, Colorado's own Amos Rose has built a reputation for musicality, dynamic personal expression, and nuanced partnership mechanics. In the classroom, Amos creates an environment that is equal parts playful and purposeful, helping students find new ways to connect and move with their partners. Expect to play, explore, and leave with something real to take to the social floor.";

const connieLoveBio =
    'Constance Harris aka Connie Love is a dance artist, choreographer, producer, and educator whose movement practice blends traditional and contemporary African dance with Hip-Hop, House, and social partner dance, informed by training in Lindy Hop and West Coast Swing. With an MFA in Dance from the University of Colorado Boulder, she creates joyful, community-centered experiences that celebrate Black diasporic movement traditions while inviting people to connect through rhythm, musicality, and shared movement.';

const cyleDixonBio =
    "At 29 years old, Cyle Dixon is a proud Cleveland native and award-winning dancer who discovered his passion for artistic expression early in life. He often reflects on how he first learned to hear music from the soul while soul line dancing at barbecues and singing in church as a child. Cyle's main goal is to help preserve African-American dance style and art forms.";

export const INSTRUCTOR_PROFILES: InstructorProfile[] = [
    {
        name: 'Krystal Wilkerson',
        profileImg: krystalWilkersonProfile,
        bio: krystalWilkersonBio,
    },
    {
        name: 'Adam Wilkerson',
        profileImg: adamWilkersonProfile,
        bio: adamWilkersonBio,
    },
    {
        name: 'Jenny Sowden',
        profileImg: jennySowdenProfile,
        bio: jennySowdenBio,
    },
    {
        name: "Tim O'Neill",
        profileImg: timOneilProfile,
        bio: timOneillBio,
    },
    {
        name: 'Jae Wilson',
        profileImg: jaeWilsonProfile,
        bio: JaeWilsonBio,
    },
    {
        name: 'Gwen Bone',
        profileImg: gwenBoneProfile,
        bio: gwenBoneBio,
    },
    {
        name: 'Amos Rose',
        profileImg: amosRoseProfile,
        bio: amosRoseBio,
    },
    {
        name: 'Connie Love',
        profileImg: connieLoveProfile,
        bio: connieLoveBio,
    },
    {
        name: 'Cyle Dixon',
        profileImg: cyleDixonProfile,
        bio: cyleDixonBio,
    },
];
