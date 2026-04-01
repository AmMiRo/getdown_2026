import styled from 'styled-components';
import { FAQS } from './faq-utils';
import { PageHeading, PageSubHeading, PageWrapper } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

function FAQ() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{SCHEDULE_TITLE_TEXT}</PageHeading>
            <PageSubHeading>{SCHEDULE_SUBTITLE_TEXT}</PageSubHeading>
            <FAQsWrapper>
                {FAQS.map((qAndA: string[], index) => (
                    <QAndAWrapper key={index}>
                        {qAndA.map((text: string, i) => (
                            <FAQContent key={i}>{text}</FAQContent>
                        ))}
                    </QAndAWrapper>
                ))}
            </FAQsWrapper>
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const FAQsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0 1rem;
    max-width: 100rem;
`;

const QAndAWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 3.2rem;
    width: 100%;
`;

const FAQContent = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 0.5rem;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const SCHEDULE_TITLE_TEXT = "THE FAQ's";

const SCHEDULE_SUBTITLE_TEXT = '(SO FAR...)';

export default FAQ;
