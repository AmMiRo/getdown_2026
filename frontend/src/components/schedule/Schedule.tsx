import { useState } from 'react';
import AccordionItem from 'components/AccordionItem';
import { type DaySection, DAYSECTIONS } from './schedule-utils';
import { PageWrapper, PageHeading, PageSubHeading } from 'global/Styles';
import Colors from 'global/colors';

// ─── Components ──────────────────────────────────────────────────────────────

function Schedule() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{SCHEDULE_TITLE_TEXT}</PageHeading>
            <PageSubHeading>{SCHEDULE_SUBTITLE_TEXT}</PageSubHeading>

            {DAYSECTIONS.map((day: DaySection, index) => (
                <AccordionItem
                    key={index}
                    title={day.title}
                    body={day.body}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                />
            ))}
        </PageWrapper>
    );
}

// ─── Constants ───────────────────────────────────────────────────────────────

const SCHEDULE_TITLE_TEXT = 'THE SCHEDULE';

const SCHEDULE_SUBTITLE_TEXT = '(SO FAR...)';

export default Schedule;
