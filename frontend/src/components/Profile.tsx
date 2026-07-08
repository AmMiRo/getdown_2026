import { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { X } from 'lucide-react';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ProfileData {
    name: string;
    profileImg: string;
    bio: string;
}

interface ProfileProps {
    profile: ProfileData;
    isModalProfile: boolean;
}

interface ProfileModalProps {
    profile: ProfileData;
    onClose: () => void;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Profile(props: ProfileProps) {
    const { profile, isModalProfile } = props;
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <ProfileWrapper>
                <ProfileImg
                    style={{ cursor: isModalProfile ? 'pointer' : 'default' }}
                    src={profile.profileImg}
                    alt={`Picture of ${profile.name}`}
                    onClick={isModalProfile ? () => setModalOpen(true) : undefined}
                />
                <ProfileName>{profile.name}</ProfileName>
            </ProfileWrapper>

            {modalOpen && isModalProfile && (
                <ProfileModal profile={profile} onClose={() => setModalOpen(false)} />
            )}
        </>
    );
}

function ProfileModal({ profile, onClose }: ProfileModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent | TouchEvent) => {
            if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
                e.preventDefault();
                e.stopPropagation();
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [onClose]);

    return (
        <Overlay onClick={(e) => e.stopPropagation()} onTouchStart={(e) => e.stopPropagation()}>
            <ModalContent ref={modalRef}>
                <CloseButton onClick={onClose} size={30} />

                <ModalName color={Colors.pink}>{profile.name}</ModalName>
                <ProfileImg
                    style={{ width: '75%' }}
                    src={profile.profileImg}
                    alt={`Picture of ${profile.name}`}
                />
                <ModalBio>{profile.bio}</ModalBio>
            </ModalContent>
        </Overlay>
    );
}

// ─── Styled Components ────────────────────────────────────────────────────────

const fadeIn = keyframes`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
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
    border-radius: 50%;
    object-fit: cover;
`;

const ProfileName = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1rem;
    margin-top: 0.5rem;
    text-transform: uppercase;
`;

const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    pointer-events: all;
    animation: ${fadeIn} 0.25s ease forwards;
`;

const ModalContent = styled.div`
    position: relative;
    background: ${Colors.navy};
    border: 1px solid ${Colors.pink};
    border-radius: 10px;
    box-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink},
        0 0 20px ${Colors.pink};
    padding: 2.5rem;
    max-width: 30rem;
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: ${fadeIn} 0.3s ease forwards;
`;

const CloseButton = styled(X)`
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: ${Colors.pink};
    filter: drop-shadow(0 0 6px ${Colors.pink});
    padding: 0;

    &:hover {
        filter: drop-shadow(0 0 12px ${Colors.pink});
    }
`;

const ModalName = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    font-weight: 400;
    text-transform: uppercase;
    margin: 1rem 0;
    text-align: center;
`;

const ModalBio = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 300;
    line-height: 1.4;
    text-align: center;
    white-space: pre-line;
`;

export default Profile;
