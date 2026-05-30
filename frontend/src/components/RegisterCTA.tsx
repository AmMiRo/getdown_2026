import styled from 'styled-components';
import { NeonButton } from './Button';
import { TICKET_TAILOR_REGISTRATION_URL } from 'global/constants';
import Colors from 'global/colors';

// ─── Components ──────────────────────────────────────────────────────────────

function RegistrationCTA() {
    return (
        <CTAButton
            as="a"
            href={TICKET_TAILOR_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            backgroundColor={Colors.navy}
            textColor={Colors.white}
            height={80}
            width={400}
        >
            {REGISTER_NOW_TEXT}
        </CTAButton>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CTAButton = styled(NeonButton)`
    border-radius: 4rem;
    font-size: 4rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const REGISTER_NOW_TEXT = 'REGISTER NOW';

export default RegistrationCTA;
