import styled from 'styled-components';
import { type SocialIcon, SOCIAL_ICONS } from 'global/socials';
// ─── Types ───────────────────────────────────────────────────────────────────

interface SocialsLinkProps {
    logo: string;
    url: string;
    altText: string;
}

// ─── Components ──────────────────────────────────────────────────────────────

function SocialsLinks() {
    return (
        <SocialsLinksWrapper>
            {SOCIAL_ICONS.map((linkData: SocialIcon) => (
                <SocialsLink
                    key={linkData.url}
                    logo={linkData.logo}
                    url={linkData.url}
                    altText={linkData.altText}
                />
            ))}
        </SocialsLinksWrapper>
    );
}

function SocialsLink(props: SocialsLinkProps) {
    const { logo, url, altText } = props;

    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            <LogoImg src={logo} alt={altText} />
        </a>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const SocialsLinksWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 9.5rem;
    transform: translateY(50%);
`;

const LogoImg = styled.img`
    height: 4rem;
    margin: 0;
`;

export default SocialsLinks;
