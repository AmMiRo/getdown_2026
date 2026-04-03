import facebookLogo from 'assets/images/Facebook_logo.svg';
import instagramLogo from 'assets/images/Instagram_logo.svg';
import { FACEBOOK_URL, INSTAGRAM_URL } from './constants';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SocialIcon {
    logo: string;
    url: string;
    altText: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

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
];
