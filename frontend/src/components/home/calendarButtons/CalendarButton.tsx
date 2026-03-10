import styled from 'styled-components';
import NeonText from '../../NeonText';
import Fonts from '../../../global/Fonts';
import Colors from '../../../global/Colors';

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
            <NeonButton onClick={() => handleDownload(eventICS, `${title}.ics`)}>
                ADD TO CALENDAR
            </NeonButton>
        </CalendarLinkWrapper>
    );
}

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

const NeonButton = styled.button`
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    border: 2px solid ${Colors.white};
    border-radius: 2.5rem;
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.2rem;
    font-weight: 200;
    padding: 1rem 1.5rem;
    margin: 2rem 0;
    cursor: pointer;
    outline: none;
    box-shadow:
        0 0 5px ${Colors.white},
        0 0 10px ${Colors.white},
        0 0 15px ${Colors.pink},
        0 0 20px ${Colors.pink};
    transition: box-shadow 0.2s ease-in-out;

    &:hover {
        box-shadow:
            0 0 5px ${Colors.white},
            0 0 10px ${Colors.white},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink},
            0 0 25px ${Colors.pink},
            0 0 30px ${Colors.pink};
    }

    &::-moz-focus-inner {
        border: 0;
        padding: 0;
    }
`;

export default CalendarButton;
