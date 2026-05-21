import styled from 'styled-components';
import { type InstructorProfile, INSTRUCTOR_PROFILES } from './instructors-utils';
import { PageWrapper, PageHeading, PageSubHeading } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface ProfileProps {
    profile: InstructorProfile;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Instructors() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{INSTRUCTOR_HEADING_TEXT}</PageHeading>
            <PageSubHeading>{INSTRUCTOR_SUBHEADING_TEXT}</PageSubHeading>

            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {INSTRUCTOR_PROFILES.map((profile: InstructorProfile, index) => (
                    <Profile key={index} profile={profile} />
                ))}
            </ProfileGroupWrapper>
        </PageWrapper>
    );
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

const INSTRUCTOR_HEADING_TEXT = 'INSTRUCTORS';

const INSTRUCTOR_SUBHEADING_TEXT = '(SO FAR...)';

export default Instructors;
