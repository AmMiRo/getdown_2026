import styled from 'styled-components';
import {
    type ClassDescription,
    CLASS_DESCRIPTIONS,
    INSTRUCTOR_PROFILES_BY_NAME,
} from './workshop-content';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface ClassProps {
    classInfo: ClassDescription;
}

interface ProfileProps {
    instructorName: string;
}

interface InstructorProfile {
    name: string;
    profileImg: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

function ClassDescriptions() {
    return (
        <DescriptionsWrapper>
            {CLASS_DESCRIPTIONS.map((classItem: ClassDescription, index) => (
                <Description key={index} classInfo={classItem} />
            ))}
        </DescriptionsWrapper>
    );
}

function Description({ classInfo }: ClassProps) {
    const { title, instructors, level, location, description, time } = classInfo;

    return (
        <DescriptionWrapper id={title.replaceAll(' ', '_')}>
            <TitleText color={Colors.orange}>{title}</TitleText>

            <ProfileGroupWrapper>
                {instructors.map((instructorName, index) => (
                    <Profile key={index} instructorName={instructorName} />
                ))}
            </ProfileGroupWrapper>

            <InfoText>{time}</InfoText>
            <InfoText>{location}</InfoText>
            <InfoText>{level}</InfoText>

            <DescriptionText>{description}</DescriptionText>
        </DescriptionWrapper>
    );
}

function Profile({ instructorName }: ProfileProps) {
    // This allows a string to be used to index an object's value
    const profile: InstructorProfile =
        INSTRUCTOR_PROFILES_BY_NAME[instructorName as keyof typeof INSTRUCTOR_PROFILES_BY_NAME];

    return (
        <ProfileWrapper>
            <ProfileImg src={profile.profileImg} alt={`Picture of ${profile.name}`} />
            <ProfileName>{profile.name}</ProfileName>
        </ProfileWrapper>
    );
}

// ─── Styled Components ────────────────────────────────────────────────────────

const DescriptionsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

const DescriptionWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

const TitleText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 5rem;
    text-align: center;
`;

const ProfileGroupWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 48rem;
    padding: 0 1rem;
    width: 100%;
`;

const ProfileWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 1rem;
    width: 9rem;
`;

const ProfileImg = styled.img`
    width: 100%;
`;

const ProfileName = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1rem;
    text-transform: uppercase;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    margin-bottom: 1rem;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

const DescriptionText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    line-height: 2.4rem;
    margin-bottom: 1rem;
    max-width: 80rem;
    text-align: center;
    width: 90%;
`;

export default ClassDescriptions;
