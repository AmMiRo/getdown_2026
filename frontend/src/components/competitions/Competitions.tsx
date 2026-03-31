import styled from 'styled-components';
import { PageHeading, PageSubHeading, PageWrapper, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type Comp, COMPS } from './competitions-utils';

function Competitions() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>
            <PageSubHeading>{SUBHEADING_TEXT}</PageSubHeading>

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
            <CompDescription>{description}</CompDescription>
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
    // font-style: italic;
    // font-weight: 800;
`;

const CompDescription = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    line-height: 2.25rem;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'COMPETITIONS';

const SUBHEADING_TEXT = '(SO FAR...)';

export default Competitions;
