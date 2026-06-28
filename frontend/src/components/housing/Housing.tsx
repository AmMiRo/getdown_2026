import { type ReactNode, useState } from 'react';
import styled from 'styled-components';
import AccordionItem from 'components/AccordionItem';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { DISCORD_URL } from 'global/constants';
import hotelBlockCodeExample from 'assets/images/hotelBlockCodeExample.png';
import { NeonButton } from 'components/Button';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Lodging {
    title: string;
    body: ReactNode;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Housing() {
    const [accordionIsOpen, setAccordionIsOpen] = useState<boolean>(false);

    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <VenueHeading color={Colors.orange}>{DISCORD_TITLE_TEXT}</VenueHeading>

            <DiscordButton
                as="a"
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
            <NeonInfoText
                color={Colors.pink}
                as={'a'}
                href={HOTEL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {BOOK_HERE_TEXT}
            </NeonInfoText>

            <InfoText style={{ marginBottom: '2rem' }}>{BOOKING_CLOSED_TEXT}</InfoText>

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

const Content = styled.div`
    padding: 0 0 1.5rem 0;
`;

const ContentHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    margin-bottom: 1rem;
`;

const ContentText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
`;

const ImgWrapper = styled.div`
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
    width: 100%;
`;

const ContentImg = styled.img`
    width: 90%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'Housing';

const DISCORD_TITLE_TEXT = 'COORDINATE WITH OUR COMMUNITY ON OUR DISCORD';

const JOIN_DISCORD_TEXT = 'JOIN DISCORD';

const HOTEL_BLOCK_TEXT = 'HYATT PLACE BOULDER';

const BOOK_HERE_TEXT = 'BOOK HERE';

// const HOTEL_BLOCK_BOOKING_URL =
//     'https://www.hyatt.com/hyatt-place/en-US/denzb-hyatt-place-boulder-pearl-street?corp_id=G-AVBR';

const HOTEL_BOOKING_URL =
    'https://www.hyatt.com/hyatt-place/en-US/denzb-hyatt-place-boulder-pearl-street';

const BOOKING_CLOSED_TEXT = '~ block pricing deadline has passed ~';

const HOTEL_ADDRESS = '2280 Junction Pl., Boulder, CO 80301';

const HOTEL_MAP_URL = 'https://maps.app.goo.gl/w6ZXWv8UWNy3LsHT6';

export const HOTEL_BLOCK_RATE_CODE = 'G-AVBR';

const HOTEL_CODE_IMG_ALT_TEXT = 'Image of hotel booking website using the room block rate code';

const HOTEL_BLOCK_DETAILS: Lodging = {
    title: 'Hotel Block Details',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center', fontSize: '2rem', lineHeight: '2.4rem' }}>
                RESERVATION DEADLINE FOR BLOCK PRICING HAS PASSED
            </ContentText>
            <ContentHeading color={Colors.pink}>Room Block Rate code:</ContentHeading>

            <ContentText>{HOTEL_BLOCK_RATE_CODE}</ContentText>

            <ImgWrapper>
                <ContentImg src={hotelBlockCodeExample} alt={HOTEL_CODE_IMG_ALT_TEXT} />
            </ImgWrapper>

            <ContentHeading color={Colors.pink}>
                Reservation Cut-Off Date: June 23, 2026
            </ContentHeading>

            <ContentText>
                You'll be able to block rooms within the dates 7/23-7/27. If you need a day before
                or after, contact the hotel to ask for an extension.
            </ContentText>

            <ContentHeading color={Colors.pink}>Available Room Types:</ContentHeading>

            <ContentText>King Bed and sleeper sofa $189/night</ContentText>
            <ContentText>Two Queen Bed and sleeper sofa $199/night</ContentText>
            <ContentText>Room Tax: 14.69%</ContentText>
        </Content>
    ),
};

export default Housing;
