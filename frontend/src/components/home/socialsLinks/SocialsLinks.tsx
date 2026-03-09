import styled from 'styled-components';
import { socialsList } from './fixtures';
import type { SocialsData } from './fixtures';
import SocialsLink from './SocialsLink';

function SocialsLinks() {
    return (
        <SocialsLinksWrapper>
            {socialsList.map((linkData: SocialsData) => (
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

const SocialsLinksWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 9.5rem;
    transform: translateY(50%);
`;

export default SocialsLinks;
