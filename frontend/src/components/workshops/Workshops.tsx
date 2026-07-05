import { type ReactNode, useState } from 'react';
import styled from 'styled-components';
import { Download } from 'lucide-react';
import AccordionItem from 'components/AccordionItem';
import ClassScheduleTable from './ScheduleTableClasses';
import ClassDescriptions from './ClassDescriptions';
import { NeonButton } from 'components/Button';
import { SATURDAY_CLASSES, SUNDAY_CLASSES } from './workshop-utils';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { handleDownload } from 'global/utils';
import workshopScheduleImg from 'assets/images/downloadables/downloadable_workshop_schedule.jpg';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface AccordionInfo {
    title: string;
    body: ReactNode;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Workshops() {
    const [accordionIsOpen, setAccordionIsOpen] = useState<boolean>(false);

    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>Git Gud Workshops</PageHeading>

            <InfoText>{WORKSHOPS_DESCRIPTION_TEXT_1}</InfoText>

            <InfoText style={{ marginTop: '0' }}>{WORKSHOPS_DESCRIPTION_TEXT_2}</InfoText>

            <AccordionItem
                title={CLASS_LEVELS_INFO.title}
                isOpen={accordionIsOpen}
                onToggle={() => setAccordionIsOpen(!accordionIsOpen)}
                body={CLASS_LEVELS_INFO.body}
            />

            <Heading color={Colors.pink}>Class Schedules</Heading>

            <NeonButton
                style={{ margin: '3rem' }}
                onClick={() => handleDownload(workshopScheduleImg, `Workshop_Schedule.jpg`)}
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={50}
                width={300}
            >
                Workshop Schedule
                <Download style={{ marginLeft: '1rem', height: '2rem' }} />
            </NeonButton>

            <DayText color={Colors.orange}>SATURDAY</DayText>

            <ClassScheduleTable rows={SATURDAY_CLASSES} />

            <DayText color={Colors.orange}>SUNDAY</DayText>

            <ClassScheduleTable rows={SUNDAY_CLASSES} />

            <Heading color={Colors.pink}>Class Descriptions</Heading>

            <ClassDescriptions />
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin: 3rem 0;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

const Heading = styled(PageHeading)`
    margin-top: 4.5rem;
`;

const DayText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin: 3rem 0;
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

// ─── Constants ───────────────────────────────────────────────────────────────

const WORKSHOPS_DESCRIPTION_TEXT_1 =
    'At The Get Down, every class is designed to get you ready for the party. Expect a curriculum built around creativity, musicality, and the kind of partnered connection and collaboration that makes dancing the Blues so special.';

const WORKSHOPS_DESCRIPTION_TEXT_2 =
    'Come to the Git Gud workshops ready to learn, connect, and dance straight into the party.';

const CLASS_LEVELS_INFO: AccordionInfo = {
    title: 'Class Level Descriptions',
    body: (
        <Content>
            <ContentHeading color={Colors.pink}>All Levels</ContentHeading>

            <ContentText>
                All Levels classes are open to everyone and require no audition. Whether you are
                brand new to blues dancing or have been dancing for years, these classes are
                designed to be accessible and valuable to dancers of all levels and abilities.
                Expect a mix of foundational concepts and special topics with broad appeal across
                our community, offering something worthwhile no matter how long you have been on the
                floor.
            </ContentText>

            <ContentHeading color={Colors.pink}>Audition Level 1 - Experienced</ContentHeading>

            <ContentText>
                Level 1 classes are designed for dancers who have a solid foundation in blues
                dancing. To thrive at this level, you should have a strong grasp of partnered
                mechanics, solo movement and vocabulary, and experience with Jukin' and Ballroomin'
                blues dances. Placement into Level 1 requires an in-person audition at the event,
                and final level placements will be made relative to the overall range of dancers in
                attendance.
            </ContentText>

            <ContentHeading color={Colors.pink}>Audition Level 2 - Advanced</ContentHeading>

            <ContentText>
                Level 2 classes are designed for high level dancers who bring years of experience to
                the floor and are serious about deepening their craft. This level is for those who
                are ready to be challenged and are committed to focused, intentional learning.
                Placement into Level 2 requires an in-person audition at the event, and final level
                placements will be made relative to the overall range of dancers in attendance.
            </ContentText>
        </Content>
    ),
};

export default Workshops;
