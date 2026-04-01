import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Components ──────────────────────────────────────────────────────────────

function ContactTemp() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <TempMessage style={{ marginTop: '5rem' }} color={Colors.orange}>
                {TEMP_MESSAGE_TEXT}
            </TempMessage>
            <TempMessage color={Colors.orange}>{EMAIL}</TempMessage>
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const TempMessage = styled(NeonText)`
    font-family: ${Fonts.yellowtail};
    font-size: 3rem;
    margin: 1rem 0;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'CONTACT US';

const TEMP_MESSAGE_TEXT = 'Hit us up at:';

const EMAIL = 'thetriplestep@gmail.com';

export default ContactTemp;
