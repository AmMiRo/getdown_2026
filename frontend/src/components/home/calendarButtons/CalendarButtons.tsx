import styled from 'styled-components';
import type { CalEventData } from './fixtures';
import { calEventsList } from './fixtures';
import CalendarButton from './CalendarButton';

function CalendarButtons() {
    return (
        <CalendarButtonsWrapper>
            {calEventsList.map((eventData: CalEventData) => (
                <CalendarButton
                    key={eventData.title}
                    title={eventData.title}
                    date={eventData.date}
                    eventICS={eventData.eventICS}
                />
            ))}
        </CalendarButtonsWrapper>
    );
}

const CalendarButtonsWrapper = styled.div`
    display: flex;
    justify-content: space-around;
    margin: 3rem 0;
    width: 100%;
`;

export default CalendarButtons;
