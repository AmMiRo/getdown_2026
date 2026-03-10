import facebookLogo from '../../../assets/Facebook_logo.svg';
import instagramLogo from '../../../assets/Instagram_logo.svg';

export interface SocialsData {
    logo: string;
    url: string;
    altText: string;
}

export const socialsList: SocialsData[] = [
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
