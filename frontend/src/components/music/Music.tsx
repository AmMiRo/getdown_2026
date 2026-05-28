import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type MusicianProfile, MUSICIAN_PROFILES } from './music-utils';
import { DJ_APPLICATION_FORM_URL } from 'global/constants';

function Music() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <TitleText color={Colors.orange}>{LIVE_MUSIC_TEXT}</TitleText>
            <MusicianListWrapper>
                {MUSICIAN_PROFILES.map((musician: MusicianProfile, index) => (
                    <Musician
                        key={index}
                        name={musician.name}
                        img={musician.img}
                        altText={musician.altText}
                        bio={musician.bio}
                    />
                ))}
            </MusicianListWrapper>

            <TitleText color={Colors.orange}>{DJS_TEXT}</TitleText>
            <SubTitleText color={Colors.pink}>{NOW_ACCEPTING_TEXT}</SubTitleText>
            <InfoText>{DJ_APPLICTION_INFO_TEXT}</InfoText>
            <LinkText
                as="a"
                href={DJ_APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
                style={{ alignItems: 'center', display: 'flex', justifyContent: 'center' }}
            >
                {APPLY_NOW_TEXT}
            </LinkText>
        </PageWrapper>
    );
}

function Musician(props: MusicianProfile) {
    const { name, img, altText, bio } = props;

    return (
        <MusicianWrapper>
            <MusicianName color={Colors.pink}>{name}</MusicianName>
            <MusicianImg src={img} alt={altText} />
            <MusicianBio>{bio}</MusicianBio>
        </MusicianWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const TitleText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.6rem;
    margin-top: 4.5rem;
`;

const MusicianListWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

const MusicianWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
`;

const MusicianName = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.8rem;
    margin-top: 3rem;
    text-align: center;
    width: 90%;
`;

const MusicianImg = styled.img`
    border-radius: 10px;
    max-width: 36rem;
    width: 90%;
`;

const MusicianBio = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1.4rem;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

const SubTitleText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.6rem;
    margin-top: 2.8rem;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1.4rem;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

const LinkText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.2rem;
    margin-top: 2.2rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'MUSIC';

const LIVE_MUSIC_TEXT = 'LIVE MUSIC';

const DJS_TEXT = 'DJs';

const NOW_ACCEPTING_TEXT = 'NOW ACCEPTING DJ APPLICATIONS!';

const DJ_APPLICTION_INFO_TEXT =
    'Are you a DJ who loves blues music and wants to be a part of something special? We would love to hear from you! The Get Down is currently accepting DJ applications through June 7th. This is your chance to bring your sound and your energy to one of the best parties around. Do not wait too long, we cannot wait to see what you bring to the floor!';

const APPLY_NOW_TEXT = 'APPLY NOW';

export default Music;
