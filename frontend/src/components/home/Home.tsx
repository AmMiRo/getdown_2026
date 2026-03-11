import styled from 'styled-components';
import SocialsLinks from './socialsLinks';
import CalendarButtons from './calendarButtons';
import RemindersForm from './remindersForm';
import NeonText from 'components/NeonText';
import Colors from 'global/Colors';
import Fonts from 'global/Fonts';
import backgroundImg from 'assets/mountain_line_art.png';
import tgdLogo from 'assets/TGD_logo_full.png';
import recordLogo from 'assets/record_logo.png';

function Home() {
    return (
        <HomeWrapper>
            <EventOverviewSection>
                <TriplestepPresentsText>THE TRIPLESTEP PRESENTS</TriplestepPresentsText>
                <TGDLogoImg src={tgdLogo} alt="The Get Down" />
                <EventDesctiptionText>BLUES DANCE PARTY WEEKEND</EventDesctiptionText>
                <WhenAndWhereText>JULY 24-26 | BOULDER, CO</WhenAndWhereText>
                <VenueText>THE AVALON BALLROOM</VenueText>
                <SocialsLinks />
            </EventOverviewSection>
            <CalendarLinksSection>
                <TagLineText color={Colors.pink}>The "bring your party pants"</TagLineText>
                <TagLineText color={Colors.pink}>blues dance weekend</TagLineText>
                <CalendarButtons />
                <LogoDividerImg src={recordLogo} alt={'Neon Record'} />
            </CalendarLinksSection>
            <RemindersForm />
        </HomeWrapper>
    );
}

const HomeWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0;
    min-height: 100vh;
    width: 100%;
`;

const EventOverviewSection = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    background-image: url(${backgroundImg});
    background-position: center bottom;
    background-repeat: no-repeat;
    background-size: 100% auto;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 100%;
`;

const TriplestepPresentsText = styled.h1`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    font-weight: 100;
    margin-top: 2.5rem;
`;

const TGDLogoImg = styled.img`
    width: 80%;
`;

const EventDesctiptionText = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    font-weight: 200;
`;

const WhenAndWhereText = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    font-weight: 300;
    margin-top: 0.8rem;
`;

const VenueText = styled.h3`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 300;
    margin-top: 0.6rem;
`;

const CalendarLinksSection = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 2rem;
    width: 100%;
`;

const TagLineText = styled(NeonText)`
    font-family: ${Fonts.comforter};
    font-size: 4rem;
    margin-top: 3rem;
`;

const LogoDividerImg = styled.img`
    height: 4rem;
    margin: 0;
    transform: translateY(50%);
`;

export default Home;
