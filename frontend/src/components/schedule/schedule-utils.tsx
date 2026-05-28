import type { ReactNode } from 'react';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { SSB_FB_EVENT_URL, MHB_WEB_URL, TRIPLESTEP_LINKTREE_URL } from 'global/constants';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface DaySection {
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

// ─── Constants ───────────────────────────────────────────────────────────────

const THURSDAY: DaySection = {
    title: 'THURSDAY 7/23',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center' }}>
                (NOT INCLUDED WITH TGD REGISTRATION)
            </ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                Pre-game at{' '}
                <ContentText as="a" href={SSB_FB_EVENT_URL}>
                    Shimmy Shakin' Blues
                </ContentText>{' '}
                - Denver's monthly live music blues dance!
            </ContentText>

            <ContentText>Location: TBD</ContentText>
        </Content>
    ),
};

const FIRDAY: DaySection = {
    title: 'FRIDAY 7/24',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText as="a" href={MHB_WEB_URL}>
                Mile High Blues Farewell Party
            </ContentText>

            <ContentText>Location: The Avalon Ballroom - Boulder, CO</ContentText>
        </Content>
    ),
};

const SATURDAY: DaySection = {
    title: 'SATURDAY 7/25',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Daytime</ContentHeading>

            <ContentText>Workshop Auditions</ContentText>
            <ContentText>Get Gud Workshops</ContentText>
            <ContentText>Competition Prelims for The Showdown and Mixer</ContentText>
            <ContentText>Location: The Avalon Ballroom - Boulder, CO</ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>TGD PARTY: The Shindig</ContentText>
            <ContentText>Competition Finals</ContentText>
            <ContentText>Location: The Avalon Ballroom - Boulder, CO</ContentText>
        </Content>
    ),
};

const SUNDAY: DaySection = {
    title: 'SUNDAY 7/26',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Daytime</ContentHeading>

            <ContentText>Get Gud Workshops</ContentText>
            <ContentText>Location: The Avalon Ballroom - Boulder, CO</ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>TGD Party: Club Juke</ContentText>
            <ContentText>Location: The Avalon Ballroom - Boulder, CO</ContentText>
        </Content>
    ),
};

const MONDAY: DaySection = {
    title: 'MONDAY 7/27',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center' }}>
                (NOT INCLUDED WITH TGD REGISTRATION)
            </ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                After party at{' '}
                <ContentText as="a" href={TRIPLESTEP_LINKTREE_URL}>
                    Mojo Monday
                </ContentText>
            </ContentText>

            <ContentText>Location: 11th Ave Hostel - Denver, CO</ContentText>
        </Content>
    ),
};

export const DAYSECTIONS = [THURSDAY, FIRDAY, SATURDAY, SUNDAY, MONDAY];
