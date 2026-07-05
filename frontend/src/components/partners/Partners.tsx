import styled from 'styled-components';
import { PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type PartnerData, PARTNERS_LIST } from './partner-data';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface PartnerThumbProps {
    name: string;
    img: string;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Partners() {
    return (
        <StyledPageWrapper>
            <PageHeading color={Colors.navy}>Partners</PageHeading>

            <PartnerThumbsWrapper>
                {PARTNERS_LIST.map((partner: PartnerData, index) => (
                    <PartnerThumb key={index} name={partner.name} img={partner.img} />
                ))}
            </PartnerThumbsWrapper>

            <PageHeading color={Colors.navy}>Partner Details</PageHeading>

            <PartnersDetailsWrapper>
                {PARTNERS_LIST.map((partner: PartnerData, index) => (
                    <PartnerDetails
                        key={index}
                        name={partner.name}
                        url={partner.url}
                        img={partner.img}
                        description_1={partner.description_1}
                        description_2={partner.description_2}
                        description_3={partner.description_3}
                    />
                ))}
            </PartnersDetailsWrapper>
        </StyledPageWrapper>
    );
}

function PartnerThumb(props: PartnerThumbProps) {
    const { name, img } = props;

    return (
        <PartnerThumbWrapper as={'a'} href={`#${name.replaceAll(' ', '_')}`}>
            <PartnerThumbLogo src={img} alt={`${name} logo`} />
            <PartnerThumbName>{name}</PartnerThumbName>
        </PartnerThumbWrapper>
    );
}

function PartnerDetails(props: PartnerData) {
    const { name, url, img, description_1, description_2, description_3 } = props;

    return (
        <PartnerDetailsWrapper id={name.replaceAll(' ', '_')}>
            <PartnerDetailsLogo src={img} alt={`${name} logo`} />
            <PartnerDetailsName as={'a'} href={url} target="_blank" rel="noopener noreferrer">
                {name}
            </PartnerDetailsName>
            <PartnerDetailsText>{description_1}</PartnerDetailsText>
            {description_2 && <PartnerDetailsText>{description_2}</PartnerDetailsText>}
            {description_3 && <PartnerDetailsText>{description_3}</PartnerDetailsText>}
        </PartnerDetailsWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const StyledPageWrapper = styled(PageWrapper)`
    background-color: ${Colors.white};
`;

const PartnerThumbsWrapper = styled.div`
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 7rem;
    margin-top: 1rem;
    max-width: 50rem;
    width: 90%;
`;

const PartnerThumbWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    margin: 2.4rem 1rem;
    text-decoration: none;
    width: 16rem;
`;

const PartnerThumbLogo = styled.img`
    width: 100%;
`;

const PartnerThumbName = styled.p`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.25rem;
    margin-top: 0.5rem;
    text-transform: uppercase;
    text-align: center;
`;

const PartnersDetailsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 80rem;
`;

const PartnerDetailsWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    margin: 3.2rem 1rem;
`;

const PartnerDetailsName = styled.h3`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 2.6rem;
    margin: 1rem;
    text-transform: uppercase;
    text-align: center;
`;

const PartnerDetailsLogo = styled.img`
    width: 60%;
`;

const PartnerDetailsText = styled.p`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin: 0.5rem 1rem 2rem 1rem;
    margin-top: 0.5rem;
    text-align: center;
`;

export default Partners;
