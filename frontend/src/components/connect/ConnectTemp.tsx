import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type SocialIcon, SOCIAL_ICONS } from 'global/socials';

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

            <PlainText style={{ marginTop: '5rem' }}>Or</PlainText>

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

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'CONNECT';

const SOCIALS_TEXT = 'Find us on:';

const MESSAGE_US_TEXT = 'Hit us up at:';

const EMAIL = 'thetriplestep@gmail.com';

export default ConnectTemp;
