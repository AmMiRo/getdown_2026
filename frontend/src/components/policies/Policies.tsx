import { useState } from 'react';
import AccordionItem from 'components/AccordionItem';
import { PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';
import { type Policy, POLICIES_AND_RELEASES } from './policies-utils';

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

            {POLICIES_AND_RELEASES.map((policy: Policy, index) => (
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
