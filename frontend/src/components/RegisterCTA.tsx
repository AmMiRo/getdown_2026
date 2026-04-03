import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import { TICKET_TAILOR_REGISTRATION_URL } from 'global/constants';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Components ──────────────────────────────────────────────────────────────

function RegistrationCTA() {
    return (
        <CTALink
            as="a"
            href={TICKET_TAILOR_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            color={Colors.pink}
        >
            {REGISTER_NOW_TEXT}
        </CTALink>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CTALink = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
    text-align: center;
    text-decoration: underline;
    width: 95%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const REGISTER_NOW_TEXT = 'REGISTER NOW';

export default RegistrationCTA;
