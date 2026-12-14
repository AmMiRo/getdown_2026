import styled from 'styled-components';
import { PageHeading, PageWrapper, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

function FAQ() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>THE FAQ's</PageHeading>
            <FAQsWrapper>
                {FAQS.map((qAndA: string[], index) => (
                    <QAndAWrapper key={index}>
                        {qAndA.map((text: string, i) => (
                            <>
                                {i === 0 ? (
                                    <QuestionText key={i} color={Colors.orange}>
                                        {text}
                                    </QuestionText>
                                ) : (
                                    <AnswerText key={i}>{text}</AnswerText>
                                )}{' '}
                            </>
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
    max-width: 80rem;
`;

const QAndAWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 3.5rem;
    width: 100%;
`;

const QuestionText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    text-align: center;
`;

const AnswerText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 0.75rem;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const FAQS: string[][] = [
    ['Will there be comps?', 'YES - a strictly and a mix-n-match.'],
    ['Will we be dressing up?', "ALSO YES - keep your eyes open for each night's theme."],
    [
        'What about housing/lodging?',
        'We will have a room block with a hotel near The Avalon Ballroom. Check the "HOUSING" page for more details.',
    ],
    ['Why are you throwing this event?', 'We love the blues, and we wanna party with you!'],
];

export default FAQ;
