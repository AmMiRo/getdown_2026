import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import Breakpoints from 'global/breakpoints';
import { type SocialIcon, SOCIAL_ICONS } from 'global/socials';
import mtnLineArtCropped from 'assets/images/mountain_line_art_cropped.png';
import mtnLineArtFull from 'assets/images/mountain_line_art_full.png';
import tgdLogo from 'assets/images/TGD_logo_full.png';

// ─── Components ──────────────────────────────────────────────────────────────

function EventOverview() {
    return (
        <EventOverviewSectionWrapper>
            <TriplestepPresentsText>{TRIPLE_STEP_PRESENTS_TEXT}</TriplestepPresentsText>

            <TGDLogoImg src={tgdLogo} alt={TGD_LOGO_ALT_TEXT} />

            <EventDesctiptionText>{EVENT_DESCRIPTION_TEXT}</EventDesctiptionText>

            <WhenAndWhereText>{WHEN_AND_WHERE_TEXT}</WhenAndWhereText>

            <VenueText>{VENUE_TEXT}</VenueText>

            <SocialsLinksWrapper>
                {SOCIAL_ICONS.map((linkData: SocialIcon) => (
                    <SocialsLink
                        key={linkData.url}
                        logo={linkData.logo}
                        url={linkData.url}
                        altText={linkData.altText}
                    />
                ))}
            </SocialsLinksWrapper>
        </EventOverviewSectionWrapper>
    );
}

function SocialsLink(props: SocialIcon) {
    const { logo, url, altText } = props;

    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            <LogoImg src={logo} alt={altText} />
        </a>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const EventOverviewSectionWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    background-image: url(${mtnLineArtCropped});
    background-position: center bottom;
    background-repeat: no-repeat;
    background-size: 100% auto;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 100%;

    @media (min-width: ${Breakpoints.medium}) {
        background-image: url(${mtnLineArtFull});
    }
`;

const TriplestepPresentsText = styled.h1`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    font-weight: 100;
`;

const TGDLogoImg = styled.img`
    max-width: 60rem;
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

const SocialsLinksWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 9.5rem;
    transform: translateY(50%);
`;

const LogoImg = styled.img`
    height: 4rem;
    margin: 0;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const TRIPLE_STEP_PRESENTS_TEXT = 'THE TRIPLESTEP PRESENTS';

const TGD_LOGO_ALT_TEXT = 'The Get Down';

const EVENT_DESCRIPTION_TEXT = 'BLUES DANCE PARTY WEEKEND';

const WHEN_AND_WHERE_TEXT = 'JULY 24-26 | BOULDER, CO';

const VENUE_TEXT = 'THE AVALON BALLROOM';

export default EventOverview;
