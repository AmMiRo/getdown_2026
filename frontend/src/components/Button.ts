import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────
interface Props {
    backgroundColor: string;
    textColor: string;
    height: number;
    width: number;
}

// ─── Styled Components ───────────────────────────────────────────────────────

export const Button = styled.button<{
    backgroundColor: string;
    textColor: string;
    height: number;
    width: number;
}>`
    align-items: center;
    background-color: ${(props: Props) => props.backgroundColor};
    border: 1px ${Colors.navy} solid;
    border-radius: 2.5rem;
    box-shadow: none;
    color: ${(props: Props) => props.textColor};
    cursor: pointer;
    display: flex;
    font-family: ${Fonts.chivo};
    height: ${(props: Props) => props.height}px;
    justify-content: center;
    text-align: center;
    text-decoration: none;
    transition: all 0.2s ease-in-out;
    width: ${(props: Props) => props.width}px;

    &:hover {
        opacity: 0.9;
    }

    &:active {
        opacity: 1;
    }
`;

export const NeonButton = styled(Button)`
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
