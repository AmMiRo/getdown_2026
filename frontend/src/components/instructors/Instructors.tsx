import styled from 'styled-components';
import { INSTRUCTOR_PROFILES } from './instructors-utils';
import { PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';

import Profile, { type ProfileData } from 'components/Profile';

// ─── Components ──────────────────────────────────────────────────────────────

function Instructors() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{INSTRUCTOR_HEADING_TEXT}</PageHeading>

            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {INSTRUCTOR_PROFILES.map((profile: ProfileData, index) => (
                    <Profile key={index} profile={profile} isModalProfile={true} />
                ))}
            </ProfileGroupWrapper>
        </PageWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const ProfileGroupWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 3rem;
    max-width: 50rem;
    padding: 0 1rem;
    width: 100%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const INSTRUCTOR_HEADING_TEXT = 'INSTRUCTORS';

export default Instructors;
