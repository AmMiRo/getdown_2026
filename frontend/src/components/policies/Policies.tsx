import { useState } from 'react';
import AccordionItem, { type AccordionData } from 'components/AccordionItem';
import { PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';
import { POLICIES_AND_RELEASES } from './policies-content';

// ─── Components ──────────────────────────────────────────────────────────────

function Policies() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <PageWrapper>
            <PageHeading style={{ marginBottom: '3rem' }} color={Colors.pink}>
                {HEADING_TEXT}
            </PageHeading>

            {POLICIES_AND_RELEASES.map((policy: AccordionData, index) => (
                <AccordionItem
                    key={index}
                    title={policy.title}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                    body={policy.body}
                />
            ))}
        </PageWrapper>
    );
}

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'POLICIES';

export default Policies;
