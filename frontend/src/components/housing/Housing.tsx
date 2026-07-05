import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { DISCORD_URL } from 'global/constants';
import { NeonButton } from 'components/Button';

// ─── Components ──────────────────────────────────────────────────────────────

function Housing() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <VenueHeading color={Colors.orange}>{DISCORD_TITLE_TEXT}</VenueHeading>

            <DiscordButton
                as={'a'}
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={70}
                width={350}
            >
                {JOIN_DISCORD_TEXT}
            </DiscordButton>

            <VenueHeading color={Colors.orange}>{HOTEL_BLOCK_TEXT}</VenueHeading>

            <InfoText>{BLOCK_CLOSED_TEXT}</InfoText>
            <InfoText>{BOOKING_OPEN_TEXT}</InfoText>

            <NeonInfoText
                color={Colors.pink}
                as={'a'}
                href={HOTEL_BOOKING_URL}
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
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const VenueHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    margin: 0 1rem;
    margin-bottom: 2rem;
    margin-top: 7rem;
    max-width: 70rem;
    text-align: center;
    width: 90%;
`;

const DiscordButton = styled(NeonButton)`
    border-radius: 3.5rem;
    font-size: 3.5rem;
`;

const NeonInfoText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin: 3rem 0;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin: 1rem 0;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'Housing';

const DISCORD_TITLE_TEXT = 'COORDINATE WITH OUR COMMUNITY ON OUR DISCORD';

const JOIN_DISCORD_TEXT = 'JOIN DISCORD';

const HOTEL_BLOCK_TEXT = 'HYATT PLACE BOULDER';

const BLOCK_CLOSED_TEXT = 'The block pricing deadline has passed.';

const BOOKING_OPEN_TEXT = 'Rooms may still be booked at standard rates.';

const BOOK_HERE_TEXT = 'BOOK HERE';

const HOTEL_BOOKING_URL =
    'https://www.hyatt.com/hyatt-place/en-US/denzb-hyatt-place-boulder-pearl-street';

const HOTEL_ADDRESS = '2280 Junction Pl., Boulder, CO 80301';

const HOTEL_MAP_URL = 'https://maps.app.goo.gl/w6ZXWv8UWNy3LsHT6';

export default Housing;
