import styled from 'styled-components';
import NeonText from 'components/NeonText';
import RecordSectionDivider from 'components/RecordSectionDivider';
import { type CrewProfile, ORGANIZER_PROFILES, INSTRUCTOR_PROFILES } from './crew-utils';
import Fonts from 'global/fonts';
import Colors from 'global/colors';

function Crew() {
    return (
        <CrewSectionWrapper>
            <Title color={Colors.pink}>{CREW_TITLE_TEXT}</Title>
            <Subtitle>{CREW_SUBTITLE_TEXT}</Subtitle>
            <GroupHeading>{ORGANIZER_HEADING_TEXT}</GroupHeading>
            <GroupSubheading>{ORGANIZER_SUBHEADING_TEXT}</GroupSubheading>
            <ProfileGroupWrapper style={{ width: '32rem' }}>
                {ORGANIZER_PROFILES.map((profile: CrewProfile, index) => (
                    <Profile key={index} profile={profile} />
                ))}
            </ProfileGroupWrapper>
            <GroupHeading>{INSTRUCTOR_HEADING_TEXT}</GroupHeading>
            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {INSTRUCTOR_PROFILES.map((profile: CrewProfile, index) => (
                    <Profile key={index} profile={profile} />
                ))}
            </ProfileGroupWrapper>
            <RecordSectionDivider />
        </CrewSectionWrapper>
    );
}

interface Props {
    profile: CrewProfile;
}

function Profile(props: Props) {
    const { profile } = props;

    return (
        <ProfileWrapper>
            <ProfileImg src={profile.profileImg} alt={`Picture of ${profile.name}`} />
            <ProfileName>{profile.name}</ProfileName>
        </ProfileWrapper>
    );
}

const CrewSectionWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.navy};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 4rem;
`;

const Title = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
`;

const Subtitle = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
`;

const GroupHeading = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 3.4rem;
`;

const GroupSubheading = styled.h3`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 0.5rem;
`;

const ProfileGroupWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: rem;
    max-width: 46rem;
`;

const ProfileWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 1.6rem;
    width: 12rem;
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

const CREW_TITLE_TEXT = 'THE CREW';

const CREW_SUBTITLE_TEXT = '(SO FAR...)';

const ORGANIZER_HEADING_TEXT = 'ORGANIZER TEAM';

const ORGANIZER_SUBHEADING_TEXT = '~THE TRIPLESTEP~';

const INSTRUCTOR_HEADING_TEXT = 'WORKSHOP INSTRUCTORS';

export default Crew;
