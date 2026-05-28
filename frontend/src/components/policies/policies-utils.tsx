import type { ReactNode } from 'react';
import styled from 'styled-components';
import { NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Policy {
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

// ─── Constants ───────────────────────────────────────────────────────────────

const CODE_OF_CONDUCT: Policy = {
    title: 'CODE OF CONDUCT',
    body: (
        <Content>
            <ContentText>
                The Triplestep organizers aim to provide a comfortable and supportive environment in
                which we can share our love of Blues music and Blues dancing. To do so, we have
                developed the following code of conduct as a guideline for how we want to share
                space together. This code of conduct should be read as non-exclusive, and should be
                followed in letter as well as in spirit to the best of your ability.
            </ContentText>

            <ContentHeading color={Colors.pink}>BOUNDARIES AND CONSENT</ContentHeading>

            <ContentText>
                When attending an event hosted by The Triplestep you are expected to set your
                boundaries, communicate them clearly, and respect any boundaries communicated with
                you. If there seems to be a problem stating, reading, or understanding boundaries or
                consent please come to a staff member, we are happy to help you navigate any
                interpersonal issues we can before they become a problem. Any explicit disrespect or
                disregard of anyone's consent or appropriate boundaries will not be tolerated at
                this event.
            </ContentText>

            <ContentHeading color={Colors.pink}>RESPECT</ContentHeading>

            <ContentText>
                When attending an event hosted by The Triplestep you are expected to respect
                yourself, each other, our staff and volunteers, and the venues. Lack of respect will
                not be tolerated. Any form of harassment or bigotry based on ethnicity, religion,
                gender, orientation, ability, or age will be grounds for immediate removal from the
                premises without a refund at the sole discretion of the organizers and potentially a
                ban from future events hosted by The Triplestep.
            </ContentText>

            <ContentHeading color={Colors.pink}>LEGAL RESPONSIBILITY</ContentHeading>

            <ContentText>
                When attending an event hosted by The Triplestep you are expected to obey all
                relevant laws of the city, county, state, and country in which this event takes
                place in regard to how we treat each other and how you treat the staff and venue.
                Any violation of these laws while at the event can be grounds for immediate removal
                from the premises with no refund and potentially a ban from future events hosted by
                The Triplestep.
            </ContentText>

            <ContentHeading color={Colors.pink}>PERSONAL RESPONSIBILITY</ContentHeading>

            <ContentText>
                It is possible to not specifically violate any part of this code of conduct but
                still violate the spirit of the code of conduct by the accumulation of how you act
                and treat other people, objects, or places. If that happens an organizer will inform
                you of the problematic behaviors. It is your responsibility at that point to modify
                any and all aspects of your behavior or remove yourself from the situation or people
                that are causing you to act this way. Failure to do so will be grounds for immediate
                removal from the premises with no refund and potentially a ban from future events
                hosted by The Triplestep.
            </ContentText>
        </Content>
    ),
};

const GENERAL_RELEASES: Policy = {
    title: 'GENERAL RELEASES',
    body: (
        <Content>
            <ContentText>
                By attending this Tripplestep even, I acknowledge that I have read, understand, and
                agree to the following:
            </ContentText>

            <ContentHeading color={Colors.pink}>RELEASE AND INDEMNITY</ContentHeading>

            <ContentText>
                I recognize and understand the risks of physical injury inherent to the activity of
                dance and dance training, and I fully assume those risks. I hereby release The
                Triplestep and its instructors, volunteers, and organizers from all liability for
                injuries sustained or illnesses contracted by me while attending or participating in
                any dance activity. I agree to indemnify, defend, and hold harmless The Triplestep
                and its instructors, volunteers, and organizers for liabilities, costs, and
                judgments arising from acts of omissions committed by me which result in injury or
                damage to any person or property.
            </ContentText>

            <ContentHeading color={Colors.pink}>
                PHYSICAL CONDITION/MEDICAL AUTHORIZATION
            </ContentHeading>

            <ContentText>
                I hereby certify that I am physically fit for participation in The Triplestep's
                classes, competitions, and social dance activities and I have not been advised
                otherwise.
            </ContentText>

            <ContentHeading color={Colors.pink}>LOST OR STOLEN ITEMS</ContentHeading>

            <ContentText>
                I understand and agree that it is my sole responsibility to safeguard my personal
                property while attending or participating in any of The Triplestep's classes, social
                dances, or activities. I hereby release The Triplestep and its instructors,
                volunteers, and organizers from any liability for loss or damage to my personal
                property while attending or participating in The Triplestep's classes, social
                dances, or activities.
            </ContentText>

            <ContentHeading color={Colors.pink}>PHOTOGRAPHY</ContentHeading>

            <ContentText>
                I acknowledge and consent to allow The Triplestep and its organizers to use photos
                and/or videos of myself in print or electronic publications, advertisements, or on
                social media sites. I understand that in some cases my name may be used. I further
                understand no financial compensation will be for use of these photos/videos.
            </ContentText>

            <ContentText>
                As part of this commitment, I agree to arrive free of perfume, cologne, scented
                lotions, scented body spray, hairspray, and similar scented products. I also
                acknowledge that outside sanitizers are not permitted at the event, as many common
                sanitizer formulas contain ingredients that can be debilitating for sensitive
                attendees. (Scent-free sanitizer will be provided on-site for those who wish to use
                it.) I understand that everyday products such as deodorant, shampoo, and laundry
                detergent do not need to be changed.
            </ContentText>

            <ContentHeading color={Colors.pink}>OTHER POLICIES</ContentHeading>

            <ContentText>
                I acknowledge that I will abide by the policies and rules of The Triplestep
                including its Illness Safety Policy and Code of Conduct. I acknowledge that I will
                also follow instructions from The Triplestep instructors, organizers, and
                volunteers. Failure to adhere to these policies, rules, and instructions may result
                in my expulsion from The Triplestep's classes, social dances, events, and other
                activities without a refund.
            </ContentText>
        </Content>
    ),
};

const ILLNESS_AND_SAFETY: Policy = {
    title: 'ILLNESS SAFETY POLICY',
    body: (
        <Content>
            <ContentText style={{ fontWeight: '800' }}>
                All social dance events carry an inherent amount of risk for the transmission of
                respiratory and other illnesses, including COVID-19. The Triplestep's events no
                longer require masking or testing prior to attendance on the premise that current
                COVID-19 vaccines/boosters have reached a sufficient level of availability and
                proven effectiveness, coupled with broader societal immunity, so as to bring the
                level of risk in line with similar, broadly-accepted risks. Ultimately each
                individual must acknowledge and accept these risks for themselves in order to
                participate. By registering for and/or attending an event hosted by The Triplestep,
                you agree that entry is at your own risk and you voluntarily and expressly assume
                all risks associated with entry.
            </ContentText>

            <ContentText>
                The Triplestep reserves the right to change this policy at any time in response to
                changing medical or legal circumstances. Please check periodically to make sure you
                have the latest information.
            </ContentText>

            <ContentText>
                In addition to this policy, all events hosted by The Triplestep will be following
                all applicable state and local guidelines and laws for COVID-19 safety.
                Specifically, guidelines and laws for the state of Colorado, as well as the city and
                county where each Triplestep event takes place will be strictly adhered to.
            </ContentText>

            <ContentText>
                If you are experiencing symptoms of illness or have been in contact with someone who
                has, we recommend you wear a mask and/or stay home. This, in addition to hand
                washing and basic hygiene is important for the safety of ourselves and the people
                around us.
            </ContentText>
        </Content>
    ),
};

const SCENT: Policy = {
    title: 'SCENT POLICY',
    body: (
        <Content>
            <ContentText>
                I recognize that events run by The Triplestep are scent-free events, implemented out
                of genuine care for attendees who experience extreme chemical allergies and
                sensitivities. I understand that this policy exists to ensure these events remain
                healthy, safe, and accessible for our entire community.
            </ContentText>
        </Content>
    ),
};

const REFUNDS: Policy = {
    title: 'REFUND POLICY',
    body: (
        <Content>
            <ContentText>
                All sales are final. The Get Down does not issue refunds for any reason, including
                cancellations due to illness, scheduling conflicts, travel disruptions, or personal
                circumstances.
            </ContentText>
            <ContentText>
                We understand that plans can change. In the event you are unable to attend, pass
                transfers to another individual may be considered on a case-by-case basis. Please
                contact us directly if you find yourself in this situation.
            </ContentText>
            <ContentText>
                If there is any chance you may not be able to attend, we strongly encourage you to
                purchase event protection at the time of registration. Ticket Tailor, our ticketing
                platform, offers coverage through XCover, a simple way to protect your investment
                against unexpected circumstances that prevent you from attending. This option is
                available during checkout.
            </ContentText>
        </Content>
    ),
};

export const POLICIES_AND_RELEASES: Policy[] = [
    GENERAL_RELEASES,
    CODE_OF_CONDUCT,
    ILLNESS_AND_SAFETY,
    SCENT,
    REFUNDS,
];
