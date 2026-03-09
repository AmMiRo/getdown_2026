import styled from 'styled-components';

// const NeonText = styled.h2<{ color: string }>`
//     color: #ffffff;
//     text-shadow:
//         0 0 5px #fff,
//         0 0 10px #fff,
//         0 0 15px ${(props) => props.color},
//         0 0 20px ${(props) => props.color},
//         0 0 25px ${(props) => props.color},
//         0 0 30px ${(props) => props.color},
//         0 0 35px ${(props) => props.color};
// `;

const NeonText = styled.h2<{ color: string }>`
    color: #ffffff;
    text-shadow:
        0 0 5px #fff,
        0 0 10px #fff,
        0 0 15px ${(props) => props.color},
        0 0 20px ${(props) => props.color},
        0 0 25px ${(props) => props.color};
`;

export default NeonText;
