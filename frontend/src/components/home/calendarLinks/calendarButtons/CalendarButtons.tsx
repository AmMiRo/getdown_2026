import styled from 'styled-components';
import { type CalEvent, CAL_EVENTS } from './cal-link-utils';
import CalendarButton from './CalendarButton';

function CalendarButtons() {
    return (
        <CalendarButtonsWrapper>
            {CAL_EVENTS.map((eventData: CalEvent) => (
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

// ─── Styled Components ───────────────────────────────────────────────────────

const CalendarButtonsWrapper = styled.div`
    display: flex;
    justify-content: space-around;
    margin: 3rem 0;
    max-width: 60rem;
    width: 100%;
`;

export default CalendarButtons;
