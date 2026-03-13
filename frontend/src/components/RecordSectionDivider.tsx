import styled from 'styled-components';
import recordLogo from 'assets/images/record_logo.png';

function RecordSectionDivider() {
    return <LogoDividerImg src={recordLogo} alt={RECORD_LOGO_ALT_TEXT} />;
}

const LogoDividerImg = styled.img`
    height: 4rem;
    margin: 0 auto;
    margin-top: -4rem;
    transform: translateY(50%);
`;

const RECORD_LOGO_ALT_TEXT = 'Neon Record';

export default RecordSectionDivider;
