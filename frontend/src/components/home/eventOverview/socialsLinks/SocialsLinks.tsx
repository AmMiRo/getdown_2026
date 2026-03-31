import styled from 'styled-components';
import { type SocialIcon, SOCIAL_ICONS } from './socials-utils';
import SocialsLink from './SocialsLink';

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

// ─── Styled Components ───────────────────────────────────────────────────────

const SocialsLinksWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 9.5rem;
    transform: translateY(50%);
`;

export default SocialsLinks;
