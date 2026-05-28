import styled from 'styled-components';
import { PageHeading, PageWrapper, NeonText } from 'global/Styles';
import RegistrationCTA from 'components/RegisterCTA';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type Comp, COMPS } from './competitions-utils';

function Competitions() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink} style={{ marginBottom: '6rem' }}>
                {HEADING_TEXT}
            </PageHeading>

            <RegistrationCTA />

            {COMPS.map((comp: Comp, index) => (
                <Competition key={index} name={comp.name} description={comp.description} />
            ))}
        </PageWrapper>
    );
}

function Competition(props: Comp) {
    const { name, description } = props;

    return (
        <CompWrapper>
            <CompName color={Colors.orange}>{name}</CompName>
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

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'COMPETITIONS';

export default Competitions;
