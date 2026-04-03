import styled from 'styled-components';
import Colors from 'global/colors';

function ContactView() {
    return <ContactViewWrapper></ContactViewWrapper>;
}

const ContactViewWrapper = styled.div`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0;
    min-height: 100vh;
    padding-top: 7.5rem;
    width: 100%;
`;

export default ContactView;
