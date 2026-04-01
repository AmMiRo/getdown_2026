import styled from 'styled-components';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
    logo: string;
    url: string;
    altText: string;
}

function SocialsLink(props: Props) {
    const { logo, url, altText } = props;

    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            <LogoImg src={logo} alt={altText} />
        </a>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const LogoImg = styled.img`
    height: 4rem;
    margin: 0;
`;

export default SocialsLink;
