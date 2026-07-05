import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import {
    type MusicianProfile,
    MUSICIAN_PROFILES,
    type DJProfile,
    DJ_PROFILES,
} from './music-utils';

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
                        url={musician.url}
                        img={musician.img}
                        altText={musician.altText}
                        bio={musician.bio}
                    />
                ))}
            </MusicianListWrapper>

            <TitleText color={Colors.orange}>{DJS_TEXT}</TitleText>

            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {DJ_PROFILES.map((profile: DJProfile, index) => (
                    <DJ key={index} name={profile.name} profileImg={profile.profileImg} />
                ))}
            </ProfileGroupWrapper>
        </PageWrapper>
    );
}

function Musician(props: MusicianProfile) {
    const { name, url, img, altText, bio } = props;

    return (
        <MusicianWrapper>
            <MusicianName
                as={'a'}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
            >
                {name}
            </MusicianName>
            <MusicianImg src={img} alt={altText} />
            <MusicianBio>{bio}</MusicianBio>
        </MusicianWrapper>
    );
}

function DJ(props: DJProfile) {
    const { name, profileImg } = props;

    return (
        <ProfileWrapper>
            <ProfileName>{name}</ProfileName>
            <ProfileImg src={profileImg} alt={`Picture of ${name}`} />
        </ProfileWrapper>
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
    margin-bottom: 1rem;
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

const ProfileGroupWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 3rem;
    max-width: 46rem;
    padding: 0 1rem;
    width: 100%;
`;

const ProfileWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 2rem 0rem;
    width: 14rem;
`;

const ProfileImg = styled.img`
    width: 100%;
`;

const ProfileName = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1rem;
    text-transform: uppercase;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'MUSIC';

const LIVE_MUSIC_TEXT = 'LIVE MUSIC';

const DJS_TEXT = 'DJs';

export default Music;
