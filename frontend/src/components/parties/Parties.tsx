import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type PartyData, PARTIES } from './parties-utils';

// ─── Components ──────────────────────────────────────────────────────────────

function Parties() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <InfoText>All parties are BYOB</InfoText>
            <InfoText>IDs will be checked at the door</InfoText>

            {PARTIES.map((party: PartyData, index) => (
                <Party
                    key={index}
                    day={party.day}
                    theme={party.theme}
                    time={party.time}
                    location={party.location}
                    music={party.music}
                    description={party.description}
                    additionalDescription={party.additionalDescription}
                    dress={party.dress}
                />
            ))}
        </PageWrapper>
    );
}

function Party(props: PartyData) {
    const { day, theme, time, location, music, description, additionalDescription, dress } = props;

    return (
        <>
            <DayText color={Colors.orange}>{day}</DayText>
            <ThemeTitleText color={Colors.pink}>{theme}</ThemeTitleText>
            <InfoText>{time}</InfoText>
            <InfoTextLink to={'/venues'}>{location}</InfoTextLink>
            <InfoTextLink to={'/talent/music'} style={{ marginBottom: '2.4rem' }}>
                {music}
            </InfoTextLink>
            <InfoText>{description}</InfoText>
            {additionalDescription && <InfoText>{additionalDescription}</InfoText>}
            {dress && (
                <>
                    <InfoText>{FIT_INSPO_TEXT_1}</InfoText>
                    <InfoText style={{ marginTop: '0' }}>
                        {FIT_INSPO_TEXT_2}

                        <InfoText
                            style={{ marginTop: '0' }}
                            as={'a'}
                            href={INSTA_INSPO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {INSTA_TEXT}
                        </InfoText>
                    </InfoText>
                </>
            )}
        </>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const DayText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.6rem;
    margin-top: 4.5rem;
`;

const ThemeTitleText = styled(NeonText)`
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

const InfoTextLink = styled(Link)`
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

const FIT_INSPO_TEXT_1 = 'Looking for outfit inspo?';

const FIT_INSPO_TEXT_2 = 'Check out our ';

const INSTA_TEXT = 'Instagram!';

const INSTA_INSPO_URL = 'https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MTA5MDczMDQxNzUwNzYx';

export default Parties;
