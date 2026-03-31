import styled, { keyframes, css } from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

function ComingSoon() {
    return (
        <Wrapper>
            <FlickeringNeonText color={Colors.orange}>MORE</FlickeringNeonText>
            <FlickeringNeonText color={Colors.orange}>INFORMATION</FlickeringNeonText>
            <FlickeringNeonText color={Colors.orange}>COMING SOON</FlickeringNeonText>
        </Wrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const Wrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 7.5rem 0;
`;

const FlickeringNeonText = styled.h2<{ color: string }>`
    animation: ${({ color }) => css`
        ${keyframes`
            0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
                text-shadow:
                    0 0 5px ${color},
                    0 0 10px ${color},
                    0 0 15px ${color};
            }
            20%, 24%, 55% {
                text-shadow: none;
            }
        `} 5s linear infinite
    `};
    color: #ffffff;
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-style: italic;
    margin-top: 1rem;
    text-shadow:
        0 0 5px ${(props) => props.color},
        0 0 10px ${(props) => props.color},
        0 0 15px ${(props) => props.color};
`;

export default ComingSoon;
