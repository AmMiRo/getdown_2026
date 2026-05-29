import styled from 'styled-components';
import EventOverview from './EventOverview';
import CalendarLinks from './CalendarLinks';
import RemindersForm from './remindersForm-mailchimp';
import Colors from 'global/colors';

function Home() {
    return (
        <HomeWrapper>
            <EventOverview />
            <CalendarLinks />
            <RemindersForm />
        </HomeWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const HomeWrapper = styled.div`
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

export default Home;
