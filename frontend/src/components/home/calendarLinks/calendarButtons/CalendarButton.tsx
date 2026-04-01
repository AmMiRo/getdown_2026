import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Fonts from 'global/fonts';
import Colors from 'global/colors';
import { Button } from 'components/Button';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
    title: string;
    date: string;
    eventICS: string;
}

function CalendarButton(props: Props) {
    const { title, date, eventICS } = props;

    const handleDownload = (fileUrl: string, fileName: string) => {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <CalendarLinkWrapper>
            <EventText color={Colors.orange}>{title}</EventText>
            <EventDates>{date}</EventDates>
            <NeonButton
                onClick={() => handleDownload(eventICS, `${title}.ics`)}
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={36}
                width={150}
            >
                ADD TO CALENDAR
            </NeonButton>
        </CalendarLinkWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CalendarLinkWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
`;

const EventText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.5rem;
`;

const EventDates = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.5rem;
    margin-top: 1rem;
`;

const NeonButton = styled(Button)`
    border: 1px solid ${Colors.white};
    box-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    font-size: 1.2rem;
    margin-top: 2rem;

    &:hover {
        box-shadow:
            0 0 5px ${Colors.white},
            0 0 10px ${Colors.pink},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink};
    }
`;

export default CalendarButton;
