import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import ScheduleTable from 'components/schedule/ScheduleTableGeneral';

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
    font-size: 3rem;
    margin: 3rem 0;
    text-align: center;
`;
const ContentSubHeading = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
    text-align: center;
`;

const SubHeadingLink = styled(Link)`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
    text-align: center;
`;

const ContentText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
`;

// ─── Content ─────────────────────────────────────────────────────────────────

const SATURDAY_DAY_SCHEDULE = [
    { time: '10:00 am - 11:15 am', description: 'Auditions for Level 1 and 2 classes' },
    { time: '11:15 am - 12:30 pm', description: 'Class Block' },
    {
        time: '12:30 pm - 2:00 pm',
        description: 'Lunch (Front Porch Listening Party in the Main Ballroom)',
    },
    { time: '2:00 pm - 3:15 pm', description: 'Class Block' },
    { time: '3:30 pm - 4:45 pm', description: 'Class Block' },
    {
        time: '5:00 pm - 6:30 pm',
        description: 'Competition Prelims for all comps (in the Main Ballroom)',
    },
];

const SATURDAY_EVENING_SCHEDULE = [
    { time: '8:30 pm - 2:00 am', description: 'The Shindig' },
    { time: '9:45 pm', description: 'The Mixer Competition Finals' },
    { time: '11:30 pm', description: 'The Showdown Competition Finals' },
];

const SUNDAY_DAY_SCHEDULE = [
    { time: '1:30 pm - 2:45 pm', description: 'Class Block' },
    { time: '3:00 pm - 4:15 pm', description: 'Class Block' },
    { time: '4:30 pm - 5:45 pm', description: 'Class Block' },
    { time: '5:45 pm - 6:00 pm', description: 'The Wrap-Up' },
];

const SUNDAY_EVENING_SCHEDULE = [{ time: '8:30 pm - ??:?? am', description: 'Club Juke' }];

const SSB_FB_EVENT_URL = 'https://www.facebook.com/p/Shimmy-Shakin-Blues-100087825494177';

const TRIPLESTEP_LINKTREE_URL = 'https://linktr.ee/the.triplestep';

const THURSDAY: DaySection = {
    title: 'THURSDAY 7/23',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center' }}>
                ~ NOT INCLUDED WITH TGD REGISTRATION ~
            </ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentSubHeading>
                Pre-game at{' '}
                <ContentSubHeading
                    as="a"
                    href={SSB_FB_EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Shimmy Shakin' Blues
                </ContentSubHeading>{' '}
                - Denver's monthly live music blues dance!
            </ContentSubHeading>

            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>Denver Turnverein</SubHeadingLink> -{' '}
                Denver, Colorado
            </ContentSubHeading>
        </Content>
    ),
};

const FIRDAY: DaySection = {
    title: 'FRIDAY 7/24',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentSubHeading>
                <SubHeadingLink to={'/dancing/parties'}>
                    Mile High Blues Farewell Party
                </SubHeadingLink>
            </ContentSubHeading>

            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>The Avalon Ballroom</SubHeadingLink>
            </ContentSubHeading>
        </Content>
    ),
};

const SATURDAY: DaySection = {
    title: 'SATURDAY 7/25',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Day</ContentHeading>

            <ContentSubHeading>
                <SubHeadingLink to={'/dancing/workshops'}>Git Gud Workshops</SubHeadingLink> and{' '}
                <SubHeadingLink to={'/dancing/comps'}>Competition</SubHeadingLink> Prelims
            </ContentSubHeading>
            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>The Avalon Ballroom</SubHeadingLink>
            </ContentSubHeading>

            <ScheduleTable rows={SATURDAY_DAY_SCHEDULE} />

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentSubHeading>
                <SubHeadingLink to={'/dancing/parties'}>The Shindig Party</SubHeadingLink> and{' '}
                <SubHeadingLink to={'/dancing/comps'}>Competition</SubHeadingLink> Finals
            </ContentSubHeading>
            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>The Avalon Ballroom</SubHeadingLink>
            </ContentSubHeading>

            <ScheduleTable rows={SATURDAY_EVENING_SCHEDULE} />
        </Content>
    ),
};

const SUNDAY: DaySection = {
    title: 'SUNDAY 7/26',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Day</ContentHeading>

            <ContentSubHeading>
                <SubHeadingLink to={'/dancing/workshops'}>Git Gud Workshops</SubHeadingLink>
            </ContentSubHeading>
            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>The Avalon Ballroom</SubHeadingLink>
            </ContentSubHeading>

            <ScheduleTable rows={SUNDAY_DAY_SCHEDULE} />

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentSubHeading>
                <SubHeadingLink to={'/dancing/parties'}>Club Juke Party</SubHeadingLink>
            </ContentSubHeading>
            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>The Avalon Ballroom</SubHeadingLink>
            </ContentSubHeading>

            <ScheduleTable rows={SUNDAY_EVENING_SCHEDULE} />
        </Content>
    ),
};

const MONDAY: DaySection = {
    title: 'MONDAY 7/27',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center' }}>
                ~ NOT INCLUDED WITH TGD REGISTRATION ~
            </ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentSubHeading>
                After-party at{' '}
                <ContentSubHeading
                    as="a"
                    href={TRIPLESTEP_LINKTREE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Mojo Monday
                </ContentSubHeading>
            </ContentSubHeading>

            <ContentSubHeading>
                Location: <SubHeadingLink to={'/venues'}>11th Ave Hostel</SubHeadingLink> - Denver,
                CO
            </ContentSubHeading>
        </Content>
    ),
};

export const DAYSECTIONS = [THURSDAY, FIRDAY, SATURDAY, SUNDAY, MONDAY];
