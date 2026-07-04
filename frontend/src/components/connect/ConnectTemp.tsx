import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type SocialIcon, SOCIAL_ICONS } from 'global/socials';
import { NeonButton } from 'components/Button';

// ─── Components ──────────────────────────────────────────────────────────────

function ConnectTemp() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <ContextText color={Colors.orange}>{SOCIALS_TEXT}</ContextText>
            <SocialLinksWrapper>
                {SOCIAL_ICONS.map((link: SocialIcon, index) => (
                    <SocialsLink
                        key={index}
                        logo={link.logo}
                        url={link.url}
                        altText={link.altText}
                    />
                ))}
            </SocialLinksWrapper>

            <ContextText color={Colors.orange}>Message our team:</ContextText>
            <ContactButton
                as="a"
                href={GENERAL_CONTACT_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={70}
                width={350}
            >
                Message Form
            </ContactButton>

            <ContextText color={Colors.orange}>Contact the Safety & Access Team:</ContextText>
            <ContactButton
                as="a"
                href={SAFETY_AND_ACCESS_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                backgroundColor={Colors.navy}
                textColor={Colors.white}
                height={70}
                width={350}
            >
                Reporting Form
            </ContactButton>

            <ContextText color={Colors.orange}>{MESSAGE_US_TEXT}</ContextText>
            <PlainText>{EMAIL}</PlainText>
        </PageWrapper>
    );
}

function SocialsLink(props: SocialIcon) {
    const { logo, url, altText } = props;

    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            <LogoImg src={logo} alt={altText} />
        </a>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const ContextText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.6rem;
    margin-top: 7.5rem;
    max-width: 90%;
    text-align: center;
`;

const SocialLinksWrapper = styled.div`
    align-items: center;
    display: flex;
    justify-content: center;
`;

const LogoImg = styled.img`
    height: 6rem;
    margin: 0 2rem;
    margin-top: 3rem;
`;

const PlainText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 3rem;
    margin-top: 3rem;
`;

const ContactButton = styled(NeonButton)`
    border-radius: 3.5rem;
    font-size: 3.5rem;
    margin-top: 3rem;
    margin-bottom: 0;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'CONNECT';

const SOCIALS_TEXT = 'Find us on:';

const MESSAGE_US_TEXT = 'Hit us up at:';

const EMAIL = 'thetriplestep@gmail.com';

const GENERAL_CONTACT_FORM_URL = 'https://forms.gle/8oR7RFgUJRg22YwVA';

const SAFETY_AND_ACCESS_FORM_URL = 'https://forms.gle/MGpBLYwQW28DSjgb9';

export default ConnectTemp;
