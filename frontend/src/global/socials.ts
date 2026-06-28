import facebookLogo from 'assets/images/Facebook_logo.svg';
import instagramLogo from 'assets/images/Instagram_logo.svg';
import discordLogo from 'assets/images/discord_logo.svg';
import { DISCORD_URL } from './constants';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SocialIcon {
    logo: string;
    url: string;
    altText: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61586599690010';

const INSTAGRAM_URL = 'https://www.instagram.com/thegetdown.blues';

export const SOCIAL_ICONS: SocialIcon[] = [
    {
        logo: facebookLogo,
        url: FACEBOOK_URL,
        altText: 'Facebook Logo Icon',
    },
    {
        logo: instagramLogo,
        url: INSTAGRAM_URL,
        altText: 'Instagram Logo Icon',
    },
    {
        logo: discordLogo,
        url: DISCORD_URL,
        altText: 'Discord Logo Icon',
    },
];
