import type { ReactElement } from 'react';
import styled from 'styled-components';
import NeonText from 'components/NeonText';
import RecordSectionDivider from 'components/RecordSectionDivider';
import { type DayOverview, type TextLink, EVENT_SCHEDULE } from './schedule-utils';
import Fonts from 'global/fonts';
import Colors from 'global/colors';

function Schedule() {
    return (
        <SectionWrapper>
            <Title color={Colors.navy}>{SCHEDULE_TITLE_TEXT}</Title>
            <Subtitle>{SCHEDULE_SUBTITLE_TEXT}</Subtitle>
            <DaysWrapper>
                {EVENT_SCHEDULE.map((day: DayOverview, index) => (
                    <ScheduleDay key={index} day={day} />
                ))}
            </DaysWrapper>
            <RecordSectionDivider />
        </SectionWrapper>
    );
}

interface Props {
    day: DayOverview;
}

function ScheduleDay(props: Props) {
    const { day } = props;

    return (
        <DayWrapper>
            <DayTitle>{day.title}</DayTitle>
            <>
                {/* This uses reduce instead of map to build the elements, and when a Link is encountered 
                it pops the last DayContent off the accumulator and re-renders it with the ContentAnchor 
                appended inline inside the same <p> tag. */}
                {day.texts.reduce((acc: ReactElement[], text: string | TextLink, index) => {
                    if (typeof text === 'string') {
                        acc.push(<DayContent key={index}>{text}</DayContent>);
                    } else {
                        // Pop the last DayContent and re-render it with the anchor inline
                        const last = acc.pop() as ReactElement<{ children: React.ReactNode }>;
                        acc.push(
                            <DayContent key={index}>
                                {last?.props.children}
                                <ContentAnchor
                                    href={text.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {text.text}
                                </ContentAnchor>
                            </DayContent>
                        );
                    }
                    return acc;
                }, [])}
            </>
            {day.subtext && <DaySubtext>{day.subtext}</DaySubtext>}
        </DayWrapper>
    );
}

const SectionWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.white};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 4rem;
    width: 100%;
`;

const Title = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
`;

const Subtitle = styled.h2`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
`;

const DaysWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-bottom: 3rem;
    max-width: 100rem;
`;

const DayWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 3rem;
    width: 100%;
`;

const DayTitle = styled.h3`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 2.6rem;
    text-decoration: underline;
`;

const DayContent = styled.p`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

const DaySubtext = styled.p`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

const ContentAnchor = styled.a`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

const SCHEDULE_TITLE_TEXT = 'THE SCHEDULE';

const SCHEDULE_SUBTITLE_TEXT = '(SO FAR...)';

export default Schedule;
