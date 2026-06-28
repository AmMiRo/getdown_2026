import type { ReactNode } from 'react';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Pass {
    type: string[];
    price: string;
    description: string;
    isDiscontinued: boolean;
}

export interface PassList {
    title: string;
    passes: Pass[];
}

export interface SpecialtyPassInfo {
    title: string;
    body: ReactNode;
}

// ─── Styled Components ────────────────────────────────────────────────────────

const Content = styled.div`
    padding: 0 0 1.5rem 0;
`;

const ContentHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.2rem;
    margin-bottom: 1rem;
`;

const ContentText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
`;

const BulletText = styled(ContentText)`
    margin-bottom: 1rem;
`;

const BulletTextWrapper = styled.div`
    display: flex;
    margin-left: 2rem;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const FINANCIAL_AID_FORM_URL = 'https://forms.gle/dqrzU54xabh9PP1z9';
const VOLUNTEER_APPLICATION_FORM_URL = 'https://forms.gle/EsgdTzmuTeXAUmHMA';

const BULLET_POINT: ReactNode = <BulletText style={{ marginRight: '1rem' }}>●</BulletText>;

const CAREGIVER_PASS: SpecialtyPassInfo = {
    title: 'Caregiver Pass',
    body: (
        <Content>
            <ContentText>
                We recognize that caregiving responsibilities shouldn't be a barrier to joining us
                on the dance floor. The Get Down is pleased to offer a Caregiver Pass for attendees
                who share childcare or full-time caregiving duties with a partner or co-caregiver.
            </ContentText>
            <ContentText>
                A Caregiver Pass allows two caregivers to share a single event pass, taking turns on
                the floor while the other tends to their care responsibilities. This means both
                caregivers can participate in the event without needing to purchase two passes.
            </ContentText>
            <ContentText>
                To add a Caregiver Pass to your registration, simply select the Caregiver Pass
                option at checkout alongside your pass purchase.
            </ContentText>
        </Content>
    ),
};

const VOLUNTEERING: SpecialtyPassInfo = {
    title: 'Volunteers',
    body: (
        <Content>
            <ContentHeading
                as="a"
                href={VOLUNTEER_APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
                style={{
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                }}
            >
                APPLY HERE
            </ContentHeading>
            <ContentText>
                The Get Down is made possible by the passion and energy of our community, and we
                would love to have you be a part of making it happen. Volunteer opportunities will
                be available for this event, and all volunteer positions will be compensated. We are
                working on putting together the details, so stay tuned for more information on how
                you can get involved!
            </ContentText>
        </Content>
    ),
};

const FINANCIAL_AID: SpecialtyPassInfo = {
    title: 'Financial Aid',
    body: (
        <Content>
            <ContentHeading
                as="a"
                href={FINANCIAL_AID_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
                style={{
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                }}
            >
                APPLY HERE
            </ContentHeading>

            <ContentHeading color={Colors.pink}>Financial Aid & Accessibility</ContentHeading>
            <ContentText>
                We believe The Get Down is strongest when more people can be in the room. We're
                committed to reducing financial barriers while also ensuring we can sustainably
                produce the event.
            </ContentText>
            <ContentText>Application Deadline: June 23rd</ContentText>

            <ContentHeading color={Colors.pink}>How it Works</ContentHeading>
            <ContentText>
                We set aside a limited pool of funds each year to provide additional support. This
                may come in the form of partial or full discounts, depending on need and
                availability.
            </ContentText>
            <ContentText>
                Applying is simple and trust-based. We won't ask for proof of income or detailed
                financial documentation. We'll just ask a few questions to understand what kind of
                support would make it possible for you to attend.
            </ContentText>

            <ContentHeading color={Colors.pink}>How We Prioritize</ContentHeading>
            <ContentText style={{ marginBottom: '1rem' }}>
                When requests exceed available funds, we prioritize:
            </ContentText>
            <BulletTextWrapper>
                {BULLET_POINT} <BulletText>People experiencing financial hardship</BulletText>
            </BulletTextWrapper>
            <BulletTextWrapper>
                {BULLET_POINT}
                <BulletText>
                    People from historically excluded or marginalized communities
                </BulletText>
            </BulletTextWrapper>
            <BulletTextWrapper>
                {BULLET_POINT}
                <BulletText>
                    Community members who actively contribute to the culture and growth of blues
                    dancing
                </BulletText>
            </BulletTextWrapper>
            <BulletTextWrapper>
                {BULLET_POINT}
                <BulletText style={{ marginBottom: '2rem' }}>
                    First-time attendees with limited access to events
                </BulletText>
            </BulletTextWrapper>

            <ContentHeading color={Colors.pink}>A Shared Effort</ContentHeading>
            <ContentText>
                Financial aid is made possible by the community. When you contribute to our
                Financial Assistance Donation option, you're directly helping someone else join you
                on the dance floor.
            </ContentText>

            <ContentHeading color={Colors.pink}>Capacity and Processing</ContentHeading>
            <ContentText>
                Our financial aid resources are limited, and we may not be able to fulfill every
                request. We do our best to distribute support as equitably as possible while
                ensuring the event can happen at all.
            </ContentText>
            <ContentText>
                Applications will be processed at the end of every month, and the application
                deadline for Financial Aid is Tuesday, June 30th
            </ContentText>

            <ContentHeading
                as="a"
                href={FINANCIAL_AID_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
                style={{ alignItems: 'center', display: 'flex', justifyContent: 'center' }}
            >
                APPLY HERE
            </ContentHeading>
            <ContentText style={{ textAlign: 'center' }}>
                If attending The Get Down feels just out of reach financially, we encourage you to
                apply. We'd love to have you there.
            </ContentText>
        </Content>
    ),
};

export const SPECIALTY_PASSES = [CAREGIVER_PASS, VOLUNTEERING, FINANCIAL_AID];

const PASS_BUNDLES: PassList = {
    title: 'FULL PASSES + BUNDLES',
    passes: [
        {
            type: ['The Whole Shabang', '~ FLASH SALE ~', 'Available April 3-5'],
            price: '$205',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
            isDiscontinued: true,
        },
        {
            type: ['The Whole Shabang', '~ EARLY BIRD ~', 'Available through July 6'],
            price: '$265',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
            isDiscontinued: false,
        },
        {
            type: ['The Whole Shabang', '~ Standard Price ~'],
            price: '$295',
            description:
                "Get the whole weekend, workshops, parties, and all in one pass. (Shimmy Shakin' Blues pre-party and Mojo Monday afterparty not included)",
            isDiscontinued: false,
        },
        {
            type: ['Party Animal', '(parties only)'],
            price: '$125',
            description:
                'For the latest nighters and laziest brunchers - this pass gets you in to the Friday, Saturday, and Sunday night parties. See details for individual parties below.',
            isDiscontinued: false,
        },
    ],
};

const PASS_PARTIES_A_LA_CARTE: PassList = {
    title: 'A LA CARTE - PARTIES',
    passes: [
        {
            type: ['Friday Evening Party', '~ Mile High Blues Farewell ~'],
            price: '$50',
            description:
                'Mile High has been a hugely impactful event in the Colorado Blues dancing community for over 15 years. Help us celebrate the close to one chapter as we launch into the inaugural weekend of The Get Down.',

            isDiscontinued: false,
        },
        {
            type: ['Saturday Evening Party', '~ The Shindig ~'],
            price: '$50',
            description:
                'Show up with your funky formal fits, your grooviest moves, and join us for the biggest blowout of the weekend.',
            isDiscontinued: false,
        },
        {
            type: ['Sunday Evening Party', '~ Club Juke ~'],
            price: '$50',
            description:
                "Sunday night we'll be winding down the weekend in our best juke joint vibe. Take an outfit hint from Sinners(the movie) and we'll see you at the juke.",
            isDiscontinued: false,
        },
    ],
};

const PASS_WORKSHOPS_A_LA_CARTE: PassList = {
    title: 'A LA CARTE - WORKSHOPS',
    passes: [
        {
            type: ['Saturday Day', '~ Git Gud Workshops ~'],
            price: '$100',
            description:
                '3 levels of classes to choose from over 6 hours of workshops, with rockstar instructors from right here in Colorado as well as across the country.',
            isDiscontinued: false,
        },
        {
            type: ['Sunday Day', '~ Git Gud Workshops ~'],
            price: '$80',
            description:
                '3 levels of classes to choose from during 5 hours of workshops, with rockstar instructors from right here in Colorado as well as across the country.',
            isDiscontinued: false,
        },
    ],
};

export const ALL_PASSES_LISTS: PassList[] = [
    PASS_BUNDLES,
    PASS_PARTIES_A_LA_CARTE,
    PASS_WORKSHOPS_A_LA_CARTE,
];
