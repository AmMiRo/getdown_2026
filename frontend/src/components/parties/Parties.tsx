import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type PartyData, PARTIES } from './parties-utils';

// ─── Components ──────────────────────────────────────────────────────────────

function Parties() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            {PARTIES.map((party: PartyData, index) => (
                <Party
                    key={index}
                    day={party.day}
                    theme={party.theme}
                    time={party.time}
                    description={party.description}
                />
            ))}
        </PageWrapper>
    );
}

function Party(props: PartyData) {
    const { day, theme, time, description } = props;

    return (
        <>
            <DayText color={Colors.orange}>{day}</DayText>
            <ThemeText color={Colors.pink}>{theme}</ThemeText>
            <InfoText>{time}</InfoText>
            <InfoText>{description}</InfoText>
        </>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const DayText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.6rem;
    margin-top: 4.5rem;
`;

const ThemeText = styled(NeonText)`
    font-family: ${Fonts.yellowtail};
    font-size: 3.8rem;
    margin-top: 1.8rem;
    text-align: center;
    width: 90%;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1rem;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'PARTIES';

export default Parties;
