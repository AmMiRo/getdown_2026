import styled from 'styled-components';
import { NeonText, PageWrapper, PageHeading } from 'global/Styles';
// import { registrationURL } from 'global/constants';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import {
    type Pass,
    type PassList,
    PASS_BUNDLES,
    PASS_PARTIES_A_LA_CARTE,
    PASS_WORKSHOPS_A_LA_CARTE,
} from './registration-utils';

function Registration() {
    return (
        <PageWrapper>
            {/* <CTALink
                as="a"
                href={registrationURL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
            >
                {REGISTER_NOW_TEXT}
            </CTALink> */}

            <CTALink style={{ width: '90%', textAlign: 'center' }} color={Colors.pink}>
                {'FLASH SALE STARTS'}
            </CTALink>
            <CTALink style={{ width: '90%', textAlign: 'center' }} color={Colors.pink}>
                {'APRIL 3!'}
            </CTALink>

            <CTANoteWrapper>
                <CTANote>
                    <CTANote as="span" style={{ fontWeight: 600 }}>
                        {NOTE_TEXT_1}
                    </CTANote>
                    {NOTE_TEXT_2}
                </CTANote>
            </CTANoteWrapper>

            <Heading color={Colors.pink}>{HEADING_TEXT}</Heading>

            <PassListSection title={PASS_BUNDLES.title} passes={PASS_BUNDLES.passes} />

            <PassListSection
                title={PASS_PARTIES_A_LA_CARTE.title}
                passes={PASS_PARTIES_A_LA_CARTE.passes}
            />

            <PassListSection
                title={PASS_WORKSHOPS_A_LA_CARTE.title}
                passes={PASS_WORKSHOPS_A_LA_CARTE.passes}
            />
        </PageWrapper>
    );
}

function PassListSection(props: PassList) {
    const { title, passes } = props;

    return (
        <PassListWrapper>
            <PassListTitle color={Colors.pink}>{title}</PassListTitle>
            {passes.map((pass, index) => (
                <PassItem
                    key={index}
                    type={pass.type}
                    price={pass.price}
                    description={pass.description}
                />
            ))}
        </PassListWrapper>
    );
}

function PassItem(props: Pass) {
    const { type, price, description } = props;

    return (
        <PassWrapper>
            <PassTopContentWrapper>
                <PassTypeContent>
                    <>
                        {type.map((typeText, index) => {
                            return (
                                <PassTopContentText key={index} color={Colors.orange}>
                                    {typeText}
                                </PassTopContentText>
                            );
                        })}
                    </>
                </PassTypeContent>
                <PassTopContentText style={{ marginLeft: '2rem' }} color={Colors.orange}>
                    {price}
                </PassTopContentText>
            </PassTopContentWrapper>

            <PassDescription>{description}</PassDescription>
        </PassWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const CTALink = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 200;
    text-decoration: underline;
`;

const CTANoteWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 1.5rem;
    max-width: 50rem;
    width: 90%;
`;

const CTANote = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.75rem;
    font-weight: 200;
    margin-top: 0.5rem;
    text-align: center;
    text-wrap: wrap;
`;

const Heading = styled(PageHeading)`
    margin-top: 4.5rem;
`;

const PassListWrapper = styled.div`
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 1.5rem;
    max-width: 50rem;
    width: 90%;
`;

const PassListTitle = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 4.5rem;
`;

const PassWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 2rem;
    width: 100%;
`;

const PassTopContentWrapper = styled.div`
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
`;

const PassTypeContent = styled.div`
    align-items: flex-start;
    display: flex;
    flex-direction: column;
`;

const PassTopContentText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    line-height: 2rem;
`;

const PassDescription = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    font-weight: 200;
    line-height: 1.8rem;
    margin-top: 1rem;
    text-align: center;
    text-wrap: wrap;
    width: 90%;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

// const REGISTER_NOW_TEXT = 'REGISTER NOW';

const NOTE_TEXT_1 = 'Note:';

const NOTE_TEXT_2 =
    ' each attendee should process their transaction individually. EG: you cannot purchase 2 Full Weekend passes for you and your bestie in the same transaction.';

const HEADING_TEXT = 'PASSES + PRICING';
export default Registration;
