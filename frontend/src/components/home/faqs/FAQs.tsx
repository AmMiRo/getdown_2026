import styled from 'styled-components';
import NeonText from 'components/NeonText';
import { FAQS } from './faq-utils';
import Fonts from 'global/fonts';
import Colors from 'global/colors';

function FAQs() {
    return (
        <SectionWrapper>
            <Title color={Colors.pink}>{SCHEDULE_TITLE_TEXT}</Title>
            <Subtitle>{SCHEDULE_SUBTITLE_TEXT}</Subtitle>
            <FAQsWrapper>
                {FAQS.map((qAndA: string[]) => (
                    <QAndAWrapper>
                        {qAndA.map((text: string) => (
                            <FAQContent>{text}</FAQContent>
                        ))}
                    </QAndAWrapper>
                ))}
            </FAQsWrapper>
        </SectionWrapper>
    );
}

const SectionWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding: 4rem 0;
    width: 100%;
`;

const Title = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
`;

const Subtitle = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
`;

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

const SCHEDULE_TITLE_TEXT = "THE FAQ's";

const SCHEDULE_SUBTITLE_TEXT = '(SO FAR...)';

export default FAQs;
