import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Styled Components ───────────────────────────────────────────────────────

export const NeonText = styled.h2<{ color: string }>`
    color: ${Colors.white};
    letter-spacing: 0.1em;
    text-shadow:
        0 0 5px ${(props) => props.color},
        0 0 10px ${(props) => props.color},
        0 0 15px ${(props) => props.color};
`;

export const PageHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
    text-align: center;
    text-wrap: wrap;
    width: 90%;
`;

export const PageSubHeading = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
`;

export const PageWrapper = styled.div`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0;
    min-height: 100vh;
    padding: 9rem 0;
    width: 100%;
`;
