import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import { AVALON_BALLROOM_URL, AVALON_BALLROOM_MAP_URL } from 'global/constants';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Components ──────────────────────────────────────────────────────────────

function Venues() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <VenueHeading color={Colors.orange}>{WORKSHOPS_AND_PARTIES_TEXT}</VenueHeading>
            <NeonInfoText
                color={Colors.pink}
                as={'a'}
                href={AVALON_BALLROOM_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {AVALON_BALLROOM_TEXT}
            </NeonInfoText>
            <InfoText
                as={'a'}
                href={AVALON_BALLROOM_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {AVALON_BALLROOM_ADDRESS}
            </InfoText>
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const VenueHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    margin-bottom: 2rem;
    margin-top: 7rem;
    text-align: center;
`;

const NeonInfoText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 1rem;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1rem;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'VENUES';

const WORKSHOPS_AND_PARTIES_TEXT = 'All Workshops and Parties';

const AVALON_BALLROOM_TEXT = 'The Avalon Ballroom';

const AVALON_BALLROOM_ADDRESS = '6185 Arapahoe Rd., Boulder, CO 80303';

export default Venues;
