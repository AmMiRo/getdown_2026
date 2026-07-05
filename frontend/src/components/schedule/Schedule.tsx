import { useState } from 'react';
import styled from 'styled-components';
import { Download } from 'lucide-react';
import AccordionItem from 'components/AccordionItem';
import { NeonButton } from 'components/Button';
import { type AccordionContent, DAYSECTIONS, OPEN_FLOOR_SCHEDULE } from './schedule-content';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { handleDownload } from 'global/utils';
import workshopScheduleImg from 'assets/images/downloadables/downloadable_workshop_schedule.jpg';
import weekendScheduleImg from 'assets/images/downloadables/downloadable_weekend_schedule.jpg';

// ─── Components ──────────────────────────────────────────────────────────────

function Schedule() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    const openFloorIndex = DAYSECTIONS.length;

    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{SCHEDULE_TITLE_TEXT}</PageHeading>

            <SubHeadingText color={Colors.orange}>Download Schedules:</SubHeadingText>

            <DownloadButtonsWrapper>
                <DownloadButton
                    onClick={() => handleDownload(weekendScheduleImg, `Weekend_Schedule.jpg`)}
                    backgroundColor={Colors.navy}
                    textColor={Colors.white}
                    height={50}
                    width={150}
                >
                    Weekend
                    <Download style={{ marginLeft: '1rem', height: '2rem' }} />
                </DownloadButton>

                <DownloadButton
                    onClick={() => handleDownload(workshopScheduleImg, `Workshop_Schedule.jpg`)}
                    backgroundColor={Colors.navy}
                    textColor={Colors.white}
                    height={50}
                    width={150}
                >
                    Workshops
                    <Download style={{ marginLeft: '0.5rem', height: '1.6rem' }} />
                </DownloadButton>
            </DownloadButtonsWrapper>

            <AccordionSeparator />

            {DAYSECTIONS.map((day: AccordionContent, index) => (
                <AccordionItem
                    key={index}
                    title={day.title}
                    body={day.body}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                />
            ))}

            <AccordionSeparator />

            <AccordionItem
                title={OPEN_FLOOR_SCHEDULE.title}
                body={OPEN_FLOOR_SCHEDULE.body}
                isOpen={openIndex === openFloorIndex}
                onToggle={() => handleToggle(openFloorIndex)}
            />
        </PageWrapper>
    );
}

// ─── Styled Components ────────────────────────────────────────────────────────

const SubHeadingText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin: 3rem 0;
    text-align: center;
`;

const DownloadButtonsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
`;

const DownloadButton = styled(NeonButton)`
    font-size: 1.6rem;
    margin: 2rem 1rem;
`;

const AccordionSeparator = styled.div`
    height: 3rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const SCHEDULE_TITLE_TEXT = 'THE SCHEDULE';

export default Schedule;
