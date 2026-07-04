import styled from 'styled-components';
import { type CrewProfile, ORGANIZER_PROFILES } from './crew-utils';
import { PageWrapper, PageHeading, PageSubHeading } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

function Crew() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{CREW_HEADING_TEXT}</PageHeading>
            <PageSubHeading>{CREW_SUBHEADING_TEXT}</PageSubHeading>

            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {ORGANIZER_PROFILES.map((profile: CrewProfile, index) => (
                    <Profile key={index} profile={profile} />
                ))}
            </ProfileGroupWrapper>
        </PageWrapper>
    );
}

interface ProfileProps {
    profile: CrewProfile;
}

function Profile(props: ProfileProps) {
    const { profile } = props;

    return (
        <ProfileWrapper>
            <ProfileImg src={profile.profileImg} alt={`Picture of ${profile.name}`} />
            <ProfileName>{profile.name}</ProfileName>
        </ProfileWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const ProfileGroupWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 1rem;
    max-width: 46rem;
    width: 90%;
`;

const ProfileWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    margin: 2rem 1rem;
    width: 12rem;
`;

const ProfileImg = styled.img`
    width: 100%;
`;

const ProfileName = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.25rem;
    text-transform: uppercase;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const CREW_HEADING_TEXT = 'THE CREW';

const CREW_SUBHEADING_TEXT = '(SO FAR...)';

export default Crew;
