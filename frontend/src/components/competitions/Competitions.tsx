import styled from 'styled-components';
import { PageHeading, PageWrapper, NeonText } from 'global/Styles';
import RegistrationCTA from 'components/RegisterCTA';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type Comp, COMPS } from './competitions-content';

function Competitions() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>COMPETITIONS</PageHeading>
            <InfoText style={{ maxWidth: '40rem', marginTop: '2rem' }}>
                Registration for both competitions closes Saturday 7/25 at 2 pm.
            </InfoText>

            <RegistrationCTA />

            {COMPS.map((comp: Comp, index) => (
                <Competition
                    key={index}
                    name={comp.name}
                    prelims={comp.prelims}
                    finals={comp.finals}
                    description={comp.description}
                />
            ))}
        </PageWrapper>
    );
}

function Competition(props: Comp) {
    const { name, prelims, finals, description } = props;

    return (
        <CompWrapper>
            <CompName color={Colors.orange}>{name}</CompName>
            <InfoText>Prelims: {prelims}</InfoText>
            <InfoText>Finals: {finals}</InfoText>
            {description}
        </CompWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CompWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 4rem;
    max-width: 50rem;
    width: 90%;
`;

const CompName = styled(NeonText)`
    font-family: ${Fonts.yellowtail};
    font-size: 6rem;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1rem;
    text-align: center;
`;

export default Competitions;
