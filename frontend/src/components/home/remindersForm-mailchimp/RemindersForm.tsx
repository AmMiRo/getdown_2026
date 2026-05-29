import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import MailChimpForm from './MailchimpEmbeddedForm';

// ─── Components ──────────────────────────────────────────────────────────────

function RemindersForm() {
    return (
        <RemindersWrapper id="get-reminders-section">
            <RemindersHeader color={Colors.navy}>{HEADING_TEXT}</RemindersHeader>

            <ReminderSubHeadingWrapper>
                <RemindersSubheader>{SUBHEADING_TEXT_1}</RemindersSubheader>
                <RemindersSubheader>{SUBHEADING_TEXT_2}</RemindersSubheader>
            </ReminderSubHeadingWrapper>

            <EmbeddedFormWrapper>
                <MailChimpForm />
            </EmbeddedFormWrapper>
        </RemindersWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const RemindersWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.white};
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 7rem;
    padding-top: 3.5rem;
    width: 100%;
`;

const RemindersHeader = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 100;
    text-align: center;
    width: 90%;
`;

const ReminderSubHeadingWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 0.5rem;
    max-width: 50rem;
    width: 90%;
`;

const RemindersSubheader = styled.h2`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    margin-top: 0.5rem;
    text-align: center;
    text-wrap: wrap;
`;

const EmbeddedFormWrapper = styled.div`
    max-width: 60rem;
    width: 100%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'GET REMINDERS';

const SUBHEADING_TEXT_1 =
    'JUST FOR THE BIG STUFF LIKE THE FLASH SALE, REGISTRATION DEADLINES, AND KNOW-BEFORE-YOU GO COMMS';

const SUBHEADING_TEXT_2 = '(1-3 COMMS PER MONTH)';

export default RemindersForm;
