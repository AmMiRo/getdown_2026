import { useState } from 'react';
import styled, { css } from 'styled-components';
import { NeonText, PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import {
    type Pass,
    type PassList,
    type SpecialtyPassInfo,
    SPECIALTY_PASSES,
    ALL_PASSES_LISTS,
} from './registration-utils';
import RegistrationCTA from 'components/RegisterCTA';
import AccordionItem from 'components/AccordionItem';

// ─── Components ──────────────────────────────────────────────────────────────

function Registration() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <PageWrapper>
            <RegistrationCTA />

            <CTANoteWrapper>
                <CTANote>
                    <CTANote as="span" style={{ fontWeight: 600 }}>
                        {NOTE_TEXT_1}
                    </CTANote>
                    {NOTE_TEXT_2}
                </CTANote>
            </CTANoteWrapper>

            <Heading color={Colors.pink}>{HEADING_TEXT}</Heading>

            <AccordionsWrapper>
                {SPECIALTY_PASSES.map((specialtyPassInfo: SpecialtyPassInfo, index) => (
                    <AccordionItem
                        key={index}
                        title={specialtyPassInfo.title}
                        isOpen={openIndex === index}
                        onToggle={() => handleToggle(index)}
                        body={specialtyPassInfo.body}
                    />
                ))}
            </AccordionsWrapper>

            <>
                {ALL_PASSES_LISTS.map((passList: PassList, index) => (
                    <PassListSection key={index} title={passList.title} passes={passList.passes} />
                ))}
            </>

            <RegistrationCTA />

            <CTANoteWrapper>
                <CTANote>
                    <CTANote as="span" style={{ fontWeight: 600 }}>
                        {NOTE_TEXT_1}
                    </CTANote>
                    {NOTE_TEXT_2}
                </CTANote>
            </CTANoteWrapper>
        </PageWrapper>
    );
}

function PassListSection(props: PassList) {
    const { title, passes } = props;

    return (
        <PassListWrapper>
            <PassListTitle color={Colors.pink}>{title}</PassListTitle>
            {passes.map((pass, index) => (
                <PassItem
                    key={index}
                    type={pass.type}
                    price={pass.price}
                    description={pass.description}
                    isDiscontinued={pass.isDiscontinued}
                />
            ))}
        </PassListWrapper>
    );
}

function PassItem(props: Pass) {
    const { type, price, description, isDiscontinued } = props;

    return (
        <PassWrapper>
            <PassTopContentWrapper>
                <PassTypeContent>
                    <>
                        {type.map((typeText, index) => {
                            return (
                                <PassTopContentText
                                    key={index}
                                    color={Colors.orange}
                                    $isDiscontinued={isDiscontinued}
                                >
                                    {typeText}
                                </PassTopContentText>
                            );
                        })}
                    </>
                </PassTypeContent>
                <PassTopContentText
                    style={{ marginLeft: '2rem' }}
                    color={Colors.orange}
                    $isDiscontinued={isDiscontinued}
                >
                    {price}
                </PassTopContentText>
            </PassTopContentWrapper>

            <PassDescription $isDiscontinued={isDiscontinued}>{description}</PassDescription>
        </PassWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CTANoteWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 1.5rem;
    max-width: 50rem;
    width: 90%;
`;

const CTANote = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.75rem;
    font-weight: 200;
    margin-top: 0.5rem;
    text-align: center;
    text-wrap: wrap;
`;

const Heading = styled(PageHeading)`
    margin-top: 4.5rem;
`;

const AccordionsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 2rem;
    max-width: 60rem;
    width: 90%;
`;

const PassListWrapper = styled.div`
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 1.5rem;
    max-width: 50rem;
    width: 90%;
`;

const PassListTitle = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 4.5rem;
`;

const PassWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 2rem;
    width: 100%;
`;

const PassTopContentWrapper = styled.div`
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
`;

const PassTypeContent = styled.div`
    align-items: flex-start;
    display: flex;
    flex-direction: column;
`;

const PassTopContentText = styled(NeonText)<{ $isDiscontinued: boolean }>`
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 2rem;

    ${({ $isDiscontinued }) =>
        $isDiscontinued &&
        css`
            text-decoration: line-through;
        `}
`;

const PassDescription = styled.p<{ $isDiscontinued: boolean }>`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    font-weight: 200;
    line-height: 1.8rem;
    margin-top: 1rem;
    text-align: center;
    text-wrap: wrap;
    width: 90%;

    ${({ $isDiscontinued }) =>
        $isDiscontinued &&
        css`
            text-decoration: line-through;
        `}
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const NOTE_TEXT_1 = 'Note:';

const NOTE_TEXT_2 =
    ' each attendee should process their transaction individually. EG: you cannot purchase 2 Full Weekend passes for you and your bestie in the same transaction.';

const HEADING_TEXT = 'PASSES + PRICING';

export default Registration;
