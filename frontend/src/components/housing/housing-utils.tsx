import type { ReactNode } from 'react';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { HOTEL_BLOCK_RATE_CODE } from 'global/constants';
import hotelBlockCodeExample from 'assets/images/hotelBlockCodeExample.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Lodging {
    title: string;
    body: ReactNode;
}

// ─── Styled Components ────────────────────────────────────────────────────────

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

// ─── Constants & Components ──────────────────────────────────────────────────

const HOTEL_CODE_IMG_ALT_TEXT = 'Image of hotel booking website using the room block rate code';

export const HOTEL_BLOCK_DETAILS: Lodging = {
    title: 'Hotel Block Details',
    body: (
        <Content>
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
