import styled from 'styled-components';
import NeonText from 'components/NeonText';
import { type CrewProfile, organizerProfiles, instructorProfiles } from './fixtures';
import Fonts from 'global/fonts';
import Colors from 'global/colors';

function Crew() {
    return (
        <CrewSectionWrapper>
            <CrewTitle color={Colors.pink}>{CREW_TITLE_TEXT}</CrewTitle>
            <CrewSubtitle>{CREW_SUBTITLE_TEXT}</CrewSubtitle>
            <GroupHeading>{ORGANIZER_HEADING_TEXT}</GroupHeading>
            <GroupSubheading>{ORGANIZER_SUBHEADING_TEXT}</GroupSubheading>
            <ProfileGroupWrapper style={{ width: '32rem' }}>
                {organizerProfiles.map((profile) => (
                    <Profile profile={profile} />
                ))}
            </ProfileGroupWrapper>
            <GroupHeading>{INSTRUCTOR_HEADING_TEXT}</GroupHeading>
            <ProfileGroupWrapper>
                {instructorProfiles.map((profile) => (
                    <Profile profile={profile} />
                ))}
            </ProfileGroupWrapper>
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
    padding: 4.5rem 0;
`;

const CrewTitle = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
`;

const CrewSubtitle = styled.h2`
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
    margin-top: 2rem;
    max-width: 46rem;
`;

const ProfileWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 12rem;
`;

const ProfileImg = styled.img`
    width: 100%;
`;

const ProfileName = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
`;

const CREW_TITLE_TEXT = 'THE CREW';

const CREW_SUBTITLE_TEXT = '(SO FAR...)';

const ORGANIZER_HEADING_TEXT = 'ORGANIZER TEAM';

const ORGANIZER_SUBHEADING_TEXT = '~THE TRIPLESTEP~';

const INSTRUCTOR_HEADING_TEXT = 'WORKSHOP INSTRUCTORS';

export default Crew;
