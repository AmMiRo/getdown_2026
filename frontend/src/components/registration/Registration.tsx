import styled from 'styled-components';
import Colors from 'global/colors';

function Registration() {
    return <RegistrationWrapper></RegistrationWrapper>;
}

const RegistrationWrapper = styled.div`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0;
    min-height: 100vh;
    padding-top: 5rem;
    width: 100%;
`;

export default Registration;
