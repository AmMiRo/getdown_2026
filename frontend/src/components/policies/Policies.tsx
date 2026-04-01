import type { ReactNode } from 'react';
import { useState, useRef, useEffect } from 'react';
import styled, { css } from 'styled-components';
import { ChevronDown } from 'lucide-react';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type Policy, POLICIES_AND_RELEASES } from './policies-utils';

// ─── Types ───────────────────────────────────────────────────────────────────
interface AccordionItemProps {
    title: string;
    isOpen: boolean;
    onToggle: () => void;
    body: ReactNode;
}

// ─── Components ──────────────────────────────────────────────────────────────

function AccordionItem(props: AccordionItemProps) {
    const { title, isOpen, onToggle, body } = props;

    const contentRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    // The setState functions are wrapped in a setTimeout to defer them to the
    // next event loop tick and avoid cascading renders
    useEffect(() => {
        const timer = setTimeout(() => {
            if (contentRef.current) {
                setHeight(isOpen ? contentRef.current.scrollHeight : 0);
            }
        }, 0);

        return () => clearTimeout(timer);
    }, [isOpen]);

    return (
        <AccordionItemWrapper>
            <Trigger onClick={onToggle} $isOpen={isOpen}>
                <TriggerText color={Colors.orange}>{title}</TriggerText>
                <ChevronIcon size={20} $isOpen={isOpen} />
            </Trigger>
            <ContentWrapper $height={height}>
                <Content ref={contentRef}>{body}</Content>
            </ContentWrapper>
        </AccordionItemWrapper>
    );
}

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

// ─── Styled Components ───────────────────────────────────────────────────────

const AccordionItemWrapper = styled.div`
    border-bottom: 1px solid ${Colors.orange};
    box-shadow: 0 1px 0 ${Colors.orange};
    max-width: 60rem;
    width: 90%;
`;

const Trigger = styled.button<{ $isOpen: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    cursor: pointer;
    padding: 1.5rem 0;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    border-radius: 0;

    &:focus {
        outline: none;
    }

    &::-moz-focus-inner {
        border: 0;
        padding: 0;
    }

    ${({ $isOpen }) =>
        $isOpen &&
        css`
            /* Active trigger styles here */
        `}
`;

const TriggerText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
`;

const ChevronIcon = styled(ChevronDown)<{ $isOpen: boolean }>`
    color: ${Colors.white};
    filter: drop-shadow(0 0 5px ${Colors.orange}) drop-shadow(0 0 10px ${Colors.orange})
        drop-shadow(0 0 15px ${Colors.orange});
    transition: transform 0.3s ease;
    transform: ${({ $isOpen }) => ($isOpen ? 'rotate(180deg)' : 'rotate(0deg)')};
    flex-shrink: 0;
`;

const ContentWrapper = styled.div<{ $height: number }>`
    overflow: hidden;
    height: ${({ $height }) => $height}px;
    transition: height 0.3s ease;
`;

const Content = styled.div`
    padding: 0 0 1.5rem 0;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'POLICIES';

export default Policies;
