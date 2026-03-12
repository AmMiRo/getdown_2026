import styled from 'styled-components';
import CalendarButtons from './calendarButtons';
import NeonText from 'components/NeonText';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import recordLogo from 'assets/images/record_logo.png';
import highlighterLeft from 'assets/images/highlighter_left.png';
import highlighterRight from 'assets/images/highlighter_right.png';

function CalendarLinks() {
    return (
        <CalendarLinksSection>
            <TagLinesWrapperTop style={{}}>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_1}</TagLineText>
                <TagLineText style={{ fontSize: '4rem' }} color={Colors.orange}>
                    {TAG_LINE_TEXT_2}
                </TagLineText>
            </TagLinesWrapperTop>
            <TagLinesWrapperBottom>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_3}</TagLineText>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_4}</TagLineText>
            </TagLinesWrapperBottom>
            <CalendarButtons />
            <LogoDividerImg src={recordLogo} alt={RECORD_LOGO_ALT_TEXT} />
        </CalendarLinksSection>
    );
}

const CalendarLinksSection = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 3rem;
    width: 100%;
`;

const TagLinesWrapperTop = styled.div`
    align-items: center;
    background: url(${highlighterLeft}) no-repeat bottom left;
    background-size: 75%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 1rem;
    padding-bottom: 1rem;
`;

const TagLinesWrapperBottom = styled(TagLinesWrapperTop)`
    background: url(${highlighterRight}) no-repeat bottom right;
    background-size: 50%;
`;

const TagLineText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.4rem;
    font-style: italic;
    font-weight: 500;
    margin-top: 0.5rem;
`;

const LogoDividerImg = styled.img`
    height: 4rem;
    margin: 0;
    transform: translateY(50%);
`;

const TAG_LINE_TEXT_1 = 'WE LOVE THE';

const TAG_LINE_TEXT_2 = 'BLUES';

const TAG_LINE_TEXT_3 = 'AND WE WANT TO';

const TAG_LINE_TEXT_4 = 'PARTY WITH YOU';

const RECORD_LOGO_ALT_TEXT = 'Neon Record';

export default CalendarLinks;
