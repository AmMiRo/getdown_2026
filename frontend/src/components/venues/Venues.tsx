import { useState } from 'react';
import styled from 'styled-components';
import AccordionItem from 'components/AccordionItem';
import { HOTEL_BLOCK_DETAILS } from './venues-utils';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import {
    AVALON_BALLROOM_URL,
    AVALON_BALLROOM_MAP_URL,
    HOTEL_BLOCK_BOOKING_URL,
    HOTEL_MAP_URL,
} from 'global/constants';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Components ──────────────────────────────────────────────────────────────

function Venues() {
    const [accordionIsOpen, setAccordionIsOpen] = useState<boolean>(false);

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

            <VenueHeading color={Colors.orange}>{LODGING_TEXT}</VenueHeading>
            <NeonInfoText color={Colors.pink}>{HOTEL_BLOCK_TEXT}</NeonInfoText>
            <NeonInfoText
                color={Colors.pink}
                as={'a'}
                href={HOTEL_BLOCK_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {BOOK_HERE_TEXT}
            </NeonInfoText>
            <InfoText
                style={{ marginBottom: '2rem' }}
                as={'a'}
                href={HOTEL_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {HOTEL_ADDRESS}
            </InfoText>

            <AccordionItem
                title={HOTEL_BLOCK_DETAILS.title}
                isOpen={accordionIsOpen}
                onToggle={() => setAccordionIsOpen(!accordionIsOpen)}
                body={HOTEL_BLOCK_DETAILS.body}
            />
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const VenueHeading = styled(NeonText)`
    font-family: ${Fonts.yellowtail};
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

const WORKSHOPS_AND_PARTIES_TEXT = 'Workshops and Parties';

const AVALON_BALLROOM_TEXT = 'The Avalon Ballroom';

const AVALON_BALLROOM_ADDRESS = '6185 Arapahoe Rd., Boulder, CO 80303';

const LODGING_TEXT = 'Lodging';

const HOTEL_BLOCK_TEXT = 'Hotel Block at Hyatt Place Boulder';

const BOOK_HERE_TEXT = 'BOOK HERE';

const HOTEL_ADDRESS = '2280 Junction Pl., Boulder, CO 80301';

export default Venues;
