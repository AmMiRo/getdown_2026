import type { ReactElement } from 'react';
import styled from 'styled-components';
import { type DayOverview, type TextLink, EVENT_SCHEDULE } from './schedule-utils';
import { NeonText, PageWrapper, PageHeading, PageSubHeading } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface ScheduleDayProps {
    day: DayOverview;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Schedule() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{SCHEDULE_TITLE_TEXT}</PageHeading>
            <PageSubHeading>{SCHEDULE_SUBTITLE_TEXT}</PageSubHeading>

            <DaysWrapper>
                {EVENT_SCHEDULE.map((day: DayOverview, index) => (
                    <ScheduleDay key={index} day={day} />
                ))}
            </DaysWrapper>
        </PageWrapper>
    );
}

function ScheduleDay(props: ScheduleDayProps) {
    const { day } = props;

    return (
        <DayWrapper>
            <DayTitle color={Colors.orange}>{day.title}</DayTitle>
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

// ─── Styled Components ───────────────────────────────────────────────────────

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

const DayTitle = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.6rem;
`;

const DayContent = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

const DaySubtext = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

const ContentAnchor = styled.a`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 200;
    margin-top: 0.75rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const SCHEDULE_TITLE_TEXT = 'THE SCHEDULE';

const SCHEDULE_SUBTITLE_TEXT = '(SO FAR...)';

export default Schedule;
