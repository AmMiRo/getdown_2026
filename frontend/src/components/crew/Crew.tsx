import styled from 'styled-components';
import { ORGANIZER_PROFILES } from './crew-content';
import { PageWrapper, PageHeading, PageSubHeading } from 'global/Styles';
import Profile, { type ProfileData } from 'components/Profile';
import Colors from 'global/colors';

function Crew() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>THE CREW</PageHeading>
            <PageSubHeading>(SO FAR...)</PageSubHeading>

            <ProfileGroupWrapper style={{ marginBottom: '4rem' }}>
                {ORGANIZER_PROFILES.map((profile: ProfileData, index) => (
                    <Profile key={index} profile={profile} isModalProfile={false} />
                ))}
            </ProfileGroupWrapper>
        </PageWrapper>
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
    max-width: 50rem;
    width: 90%;
`;

export default Crew;
