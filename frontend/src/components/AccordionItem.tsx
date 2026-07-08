import type { ReactNode } from 'react';
import { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { ChevronDown } from 'lucide-react';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface AccordionData {
    title: string;
    body: ReactNode;
}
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
            <Trigger onClick={onToggle}>
                <TriggerText color={Colors.orange}>{title}</TriggerText>
                <ChevronIcon size={20} $isOpen={isOpen} />
            </Trigger>
            <ContentWrapper $height={height}>
                <Content ref={contentRef}>{body}</Content>
            </ContentWrapper>
        </AccordionItemWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const AccordionItemWrapper = styled.div`
    border-bottom: 1px solid ${Colors.orange};
    box-shadow: 0 1px 0 ${Colors.orange};
    max-width: 60rem;
    width: 90%;
`;

const Trigger = styled.button`
    align-items: center;
    appearance: none;
    display: flex;
    background: transparent;
    border: none;
    border-radius: 0;
    cursor: pointer;
    justify-content: space-between;
    outline: none;
    padding: 1.5rem 0;
    width: 100%;
    -webkit-appearance: none;
    -moz-appearance: none;

    &:focus {
        outline: none;
    }

    &::-moz-focus-inner {
        border: 0;
        padding: 0;
    }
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

export default AccordionItem;
