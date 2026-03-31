import facebookLogo from 'assets/images/Facebook_logo.svg';
import instagramLogo from 'assets/images/Instagram_logo.svg';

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
        url: 'https://www.facebook.com/profile.php?id=61586599690010',
        altText: 'Facebook Logo Icon',
    },
    {
        logo: instagramLogo,
        url: 'https://www.instagram.com/thegetdown.blues',
        altText: 'Instagram Logo Icon',
    },
];
