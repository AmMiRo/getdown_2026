import styled from 'styled-components';
import RecordSectionDivider from 'components/RecordSectionDivider';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import highlighterLeft from 'assets/images/highlighter_left.png';
import highlighterRight from 'assets/images/highlighter_right.png';
import { NeonButton } from 'components/Button';
import { handleDownload } from 'global/utils';
import theGetDownICS from 'assets/documents/the_get_down.ics';

function CalendarLinks() {
    return (
        <CalendarLinksSection>
            <TagLinesWrapperTop>
                <TagLineText color={Colors.orange}>WE LOVE THE</TagLineText>
                <TagLineText style={{ fontSize: '4rem' }} color={Colors.orange}>
                    BLUES
                </TagLineText>
            </TagLinesWrapperTop>
            <TagLinesWrapperBottom>
                <TagLineText color={Colors.orange}>AND WE WANT TO</TagLineText>
                <TagLineText color={Colors.orange}>PARTY WITH YOU</TagLineText>
            </TagLinesWrapperBottom>

            <NeonButton
                onClick={() => handleDownload(theGetDownICS, `THE_GET_DOWN.ics`)}
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={50}
                width={250}
            >
                ADD TO CALENDAR
            </NeonButton>

            <RecordSectionDivider />
        </CalendarLinksSection>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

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

export default CalendarLinks;
