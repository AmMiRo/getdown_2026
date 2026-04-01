import ComingSoon from 'components/ComingSoon';
// import styled from 'styled-components';
import { PageWrapper, PageHeading } from 'global/Styles';
// import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
// import Fonts from 'global/fonts';

// ─── Components ──────────────────────────────────────────────────────────────

function Venues() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <ComingSoon />
            {/* <VenueHeading color={Colors.orange}>{WORKSHOPS_AND_PARTIES_TEXT}</VenueHeading>
            <LargeInfo
                as={'a'}
                href={AVALON_BALLROOM_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {AVALON_BALLROOM_TEXT}
            </LargeInfo>
            <LargeInfo
                as={'a'}
                href={AVALON_BALLROOM_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {AVALON_BALLROOM_ADDRESS}
            </LargeInfo> */}
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

// const VenueHeading = styled(NeonText)`
//     font-family: ${Fonts.yellowtail};
//     font-size: 3.4rem;
//     margin-bottom: 2rem;
//     margin-top: 4rem;
// `;

// const LargeInfo = styled.p`
//     color: ${Colors.white};
//     font-family: ${Fonts.chivo};
//     font-size: 2rem;
//     margin-top: 1rem;
// `;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'VENUES';

// const WORKSHOPS_AND_PARTIES_TEXT = 'Workshops and Parties';

// const AVALON_BALLROOM_TEXT = 'The Avalon Ballroom';

// const AVALON_BALLROOM_URL = 'https://boulderdance.org/';

// const AVALON_BALLROOM_ADDRESS = '6185 Arapahoe Rd., Boulder, CO 80303';

// const AVALON_BALLROOM_MAP_URL = 'https://maps.app.goo.gl/1ffuFj8Q3Fo3vSUD9';

// const LODGING_TEXT = 'Lodging';

// const HOTEL_BLOCK_TEXT = 'Hotel Block at Hyatt Place Boulder -';

// const BOOK_HERE_TEXT = 'BOOK HERE';

// const BOOK_HERE_URL =
//     'https://www.hyatt.com/hyatt-place/en-US/denzb-hyatt-place-boulder-pearl-street?corp_id=G-AVBR';

// const HOTEL_ADDRESS = '2280 Junction Pl., Boulder, CO 80301';

// const HOTEL_MAP_URL = 'https://maps.app.goo.gl/N6ahDPPvdP9cLFpN9';

// const HOTEL_BLOCK_CODE_TEXT = 'Room Block Rate code: G-AVBR';

// const HOTEL_RESERVATION_CUT_OFF = 'Reservation Cut-Off Date: June 23, 2026';

// const DETAILS_TEXT = 'Details';

// const BLOCK_DATES_TEXT =
//     'You’ll be able to block rooms within the dates 7/23-7/27. If you need a day before or after, contact the hotel to ask for an extension.';

// const ROOM_TYPES_TEXT = 'Available Room Types';

// const ROOM_TYPE_1 = 'King Bed and sleeper sofa $189/night';

// const ROOM_TYPE_2 = 'Two Queen Bed and sleeper sofa $199/night';

// const ROOM_TAX_TEXT = 'Room Tax: 14.69%';

export default Venues;
