import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { DISCORD_URL } from 'global/constants';
import ScheduleTable from 'components/schedule/ScheduleTableGeneral';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface AccordionContent {
    title: string;
    body: ReactNode;
}

export interface GeneralScheduleRow {
    time: string;
    description: string;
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

const ContentSubHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.6rem;
    margin: 2rem 0;
    text-align: center;
`;

const ContentText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
    text-align: center;
`;

const ContentTextLink = styled(Link)`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
    text-align: center;
`;

// ─── Content ─────────────────────────────────────────────────────────────────

const FRIDAY_EVENING_SCHEDULE: GeneralScheduleRow[] = [
    { time: '7:30 - 8pm', description: 'Intro Lesson with Joe and Katrina' },
    { time: '8pm - 2am', description: 'Mile High Blues Farewell Party' },
    { time: '8pm', description: 'Welcome Party with DJ Vartan' },
    { time: '9pm', description: 'Rex Peoples & XFactr 1st set' },
    { time: '10pm', description: 'Instructor Demo' },
    { time: '10:15pm', description: 'Rex Peoples & XFactr 2nd set' },
    { time: '11:15pm', description: 'Mile High Blues Legacy Showcase' },
    { time: '11:30pm', description: 'Rex Peoples & XFactr 3rd set' },
    { time: '12:30am', description: 'Mile High Blues Goodbye' },
    {
        time: '12:40 - 2am',
        description: 'The Get Down Late Night with DJ Ross "2 Drinks" Blythe',
    },
];

const VENDOR_HALL_SCHEDULE: GeneralScheduleRow[] = [
    { time: '10am - 2pm', description: 'Vendor Hall in the Main Ballroom' },
];

const SATURDAY_DAY_SCHEDULE: GeneralScheduleRow[] = [
    { time: '10 - 11:15am', description: 'Auditions for Level 1 and 2 classes' },
    { time: '11:15am - 12:30pm', description: 'Class Block' },
    {
        time: '12:30 - 2pm',
        description: 'Lunch (Front Porch Listening Party in the Main Ballroom)',
    },
    { time: '2 - 3:15pm', description: 'Class Block' },
    { time: '3:30 - 4:45pm', description: 'Class Block' },
    {
        time: '5 - 6:30pm',
        description: 'Competition Prelims for all comps (in the Main Ballroom)',
    },
];

const SATURDAY_EVENING_SCHEDULE: GeneralScheduleRow[] = [
    { time: '8:30pm - 2am', description: 'The Shindig' },
    { time: '8:30pm', description: '1st DJ - Jeff Segal' },
    { time: '9:45pm', description: 'The Mixer Competition Finals' },
    { time: '10pm', description: '2nd DJ - Miranda' },
    { time: '11:30pm', description: 'The Showdown Competition Finals' },
    { time: '11:30pm', description: '3rd DJ - Marlee' },
    { time: '1 - 2am', description: '4th DJ - Ross "2 Drinks" Blythe' },
];

const SUNDAY_DAY_SCHEDULE: GeneralScheduleRow[] = [
    { time: '1:30 - 2:45pm', description: 'Class Block' },
    { time: '3 - 4:15pm', description: 'Class Block' },
    { time: '4:30 - 5:45pm', description: 'Class Block' },
    { time: '5:45 - 6pm', description: 'The Wrap-Up' },
];

const SUNDAY_EVENING_SCHEDULE: GeneralScheduleRow[] = [
    { time: '8:30pm - ??am', description: 'Club Juke' },
    { time: '8:30pm', description: '1st DJ - Marlee' },
    { time: '9pm', description: 'Nic Clark & The Buñuels 1st set' },
    { time: '10:30pm', description: 'Nic Clark & The Buñuels 2nd set' },
    { time: '12am', description: '2nd DJ - Jeff Segal' },
    { time: '1:30 - ??am', description: '3rd DJ - Miranda' },
];

const SSB_FB_EVENT_URL = 'https://www.facebook.com/p/Shimmy-Shakin-Blues-100087825494177';

const TRIPLESTEP_LINKTREE_URL = 'https://linktr.ee/the.triplestep';

const THURSDAY: AccordionContent = {
    title: 'THURSDAY 7/23',
    body: (
        <Content>
            <ContentText>~ NOT INCLUDED WITH TGD REGISTRATION ~</ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                Pre-game at{' '}
                <ContentText
                    as="a"
                    href={SSB_FB_EVENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Shimmy Shakin' Blues
                </ContentText>{' '}
                - Denver's monthly live music blues dance!
            </ContentText>

            <ContentText>
                Location: <ContentTextLink to={'/venues'}>Denver Turnverein</ContentTextLink> -{' '}
                Denver, Colorado
            </ContentText>
        </Content>
    ),
};

const FIRDAY: AccordionContent = {
    title: 'FRIDAY 7/24',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                <ContentTextLink to={'/dancing/parties'}>
                    Mile High Blues Farewell Party
                </ContentTextLink>
            </ContentText>

            <ContentText>
                Location: <ContentTextLink to={'/venues'}>The Avalon Ballroom</ContentTextLink>
            </ContentText>

            <ScheduleTable rows={FRIDAY_EVENING_SCHEDULE} />
        </Content>
    ),
};

const SATURDAY: AccordionContent = {
    title: 'SATURDAY 7/25',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Day</ContentHeading>

            <ContentText>
                <ContentTextLink to={'/partners'}>Vendor Hall</ContentTextLink>
                {', '}
                <ContentTextLink to={'/dancing/workshops'}>Git Gud Workshops</ContentTextLink>
                {', and '}
                <ContentTextLink to={'/dancing/comps'}>Competition</ContentTextLink> Prelims
            </ContentText>

            <ContentText>
                Location: <ContentTextLink to={'/venues'}>The Avalon Ballroom</ContentTextLink>
            </ContentText>

            <ContentTextLink to={'/partners'}>
                <ScheduleTable rows={VENDOR_HALL_SCHEDULE} />
            </ContentTextLink>

            <ScheduleTable rows={SATURDAY_DAY_SCHEDULE} />

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                <ContentTextLink to={'/dancing/parties'}>The Shindig Party</ContentTextLink> and{' '}
                <ContentTextLink to={'/dancing/comps'}>Competition</ContentTextLink> Finals
            </ContentText>

            <ContentText>
                Location: <ContentTextLink to={'/venues'}>The Avalon Ballroom</ContentTextLink>
            </ContentText>

            <ScheduleTable rows={SATURDAY_EVENING_SCHEDULE} />
        </Content>
    ),
};

const SUNDAY: AccordionContent = {
    title: 'SUNDAY 7/26',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>Day</ContentHeading>

            <ContentText>
                <ContentTextLink to={'/dancing/workshops'}>Git Gud Workshops</ContentTextLink>
            </ContentText>
            <ContentText>
                Location: <ContentTextLink to={'/venues'}>The Avalon Ballroom</ContentTextLink>
            </ContentText>

            <ScheduleTable rows={SUNDAY_DAY_SCHEDULE} />

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                <ContentTextLink to={'/dancing/parties'}>Club Juke Party</ContentTextLink>
            </ContentText>
            <ContentText>
                Location: <ContentTextLink to={'/venues'}>The Avalon Ballroom</ContentTextLink>
            </ContentText>

            <ScheduleTable rows={SUNDAY_EVENING_SCHEDULE} />
        </Content>
    ),
};

const MONDAY: AccordionContent = {
    title: 'MONDAY 7/27',
    body: (
        <Content>
            <ContentText style={{ textAlign: 'center' }}>
                ~ NOT INCLUDED WITH TGD REGISTRATION ~
            </ContentText>

            <ContentHeading color={Colors.pink}>Evening</ContentHeading>

            <ContentText>
                After-party at{' '}
                <ContentText
                    as="a"
                    href={TRIPLESTEP_LINKTREE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Mojo Monday
                </ContentText>
            </ContentText>

            <ContentText>
                Location: <ContentTextLink to={'/venues'}>11th Ave Hostel</ContentTextLink> -
                Denver, CO
            </ContentText>
        </Content>
    ),
};

export const DAYSECTIONS = [THURSDAY, FIRDAY, SATURDAY, SUNDAY, MONDAY];

export const OPEN_FLOOR_SCHEDULE: AccordionContent = {
    title: 'OPEN FLOOR',
    body: (
        <Content>
            <ContentHeading style={{ textAlign: 'left' }} color={Colors.pink}>
                Open Floor
            </ContentHeading>
            <ContentText style={{ textAlign: 'left' }}>
                There will be OPEN FLOOR hours in the North Hall that are available for practice and
                private lessons. This will be a shared space, so you may be teaching or practicing
                alongside other attendees. There is a sound system available in the North Hall, but
                you can also bring a mini speaker to facilitate multiple styles of music in
                different sections of the room.
            </ContentText>
            <ContentText style={{ textAlign: 'left' }}>
                The Get Down is not managing scheduling or booking for private lessons, we are
                simply providing the Open Floor times and a forum as a way to help encourage private
                lessons at our event.
            </ContentText>

            <ContentHeading style={{ textAlign: 'left' }} color={Colors.pink}>
                Private Lesson Forum on{' '}
                <ContentHeading
                    color={Colors.pink}
                    as="a"
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Discord
                </ContentHeading>
            </ContentHeading>

            <ContentText style={{ textAlign: 'left' }}>
                If you're interested in offering or taking private lessons while at The Get Down,
                check out the private-lessons channel on Discord.
            </ContentText>

            <ContentHeading color={Colors.pink}>Open Floor Times</ContentHeading>

            <ContentSubHeading color={Colors.orange}>Friday</ContentSubHeading>
            <ContentText>6:00 pm - 11:00 pm</ContentText>
            <ContentSubHeading color={Colors.orange}>Saturday</ContentSubHeading>

            <ContentText>10:00 am - 2:00 pm</ContentText>
            <ContentText>9:00 pm - 12:00 am</ContentText>
            <ContentSubHeading color={Colors.orange}>Sunday</ContentSubHeading>

            <ContentText>12:30 pm - 1:30 pm</ContentText>
            <ContentText>6:00 pm - 8:30 pm</ContentText>
        </Content>
    ),
};
