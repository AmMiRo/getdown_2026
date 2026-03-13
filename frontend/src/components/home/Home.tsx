import styled from 'styled-components';
import EventOverview from './eventOverview';
import CalendarLinks from './calendarLinks';
import RemindersForm from './remindersForm';
import Crew from './crew';
import Schedule from './schedule';
import FAQs from './faqs';
import Colors from 'global/colors';

function Home() {
    return (
        <HomeWrapper>
            <EventOverview />
            <CalendarLinks />
            <RemindersForm />
            <Crew />
            <Schedule />
            <FAQs />
        </HomeWrapper>
    );
}

const HomeWrapper = styled.div`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0;
    min-height: 100vh;
    padding-top: 1rem;
    // padding-top: 3.5rem; (spacing for header)
    width: 100%;
`;

export default Home;
