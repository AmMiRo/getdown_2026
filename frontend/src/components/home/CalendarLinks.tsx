import styled from 'styled-components';
import RecordSectionDivider from 'components/RecordSectionDivider';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import highlighterLeft from 'assets/images/highlighter_left.png';
import highlighterRight from 'assets/images/highlighter_right.png';
import RegistrationCTA from 'components/RegisterCTA';
import { Button } from 'components/Button';
import theGetDownICS from 'assets/documents/the_get_down.ics';

function CalendarLinks() {
    const handleDownload = (fileUrl: string, fileName: string) => {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <CalendarLinksSection>
            <TagLinesWrapperTop>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_1}</TagLineText>
                <TagLineText style={{ fontSize: '4rem' }} color={Colors.orange}>
                    {TAG_LINE_TEXT_2}
                </TagLineText>
            </TagLinesWrapperTop>
            <TagLinesWrapperBottom style={{ marginBottom: '5rem' }}>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_3}</TagLineText>
                <TagLineText color={Colors.orange}>{TAG_LINE_TEXT_4}</TagLineText>
            </TagLinesWrapperBottom>

            <RegistrationCTA />

            <NeonButton
                onClick={() => handleDownload(theGetDownICS, `THE_GET_DOWN.ics`)}
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={50}
                width={250}
            >
                {CAL_LINK_BUTTON_TEXT}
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

const NeonButton = styled(Button)`
    border: 1px solid ${Colors.white};
    box-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    font-size: 2rem;
    margin: 5.5rem 0;

    &:hover {
        box-shadow:
            0 0 5px ${Colors.white},
            0 0 10px ${Colors.pink},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink};
    }
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const TAG_LINE_TEXT_1 = 'WE LOVE THE';

const TAG_LINE_TEXT_2 = 'BLUES';

const TAG_LINE_TEXT_3 = 'AND WE WANT TO';

const TAG_LINE_TEXT_4 = 'PARTY WITH YOU';

const CAL_LINK_BUTTON_TEXT = 'ADD TO CALENDAR';

export default CalendarLinks;
