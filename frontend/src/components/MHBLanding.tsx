import type { ReactNode } from 'react';
import styled from 'styled-components';
import { PageWrapper } from 'global/Styles';
import { MHB_FB_EVENT_URL } from 'global/constants';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import EventOverview from './home/EventOverview';
import mhbEventBanner from 'assets/images/mhb_event_banner.jpg';

// ─── Types ───────────────────────────────────────────────────────────────────
interface BulletPointProps {
    body: ReactNode;
}

// ─── Components ──────────────────────────────────────────────────────────────

function MHBLanding() {
    return (
        <PageWrapper>
            <EventOverview />

            <ContentWrapper>
                <AnnouncementText>
                    During the Friday night party of The Get Down, it is our honor to host the
                </AnnouncementText>
                <AnnouncementText style={{ fontWeight: '600', margin: '0' }}>
                    MILE HIGH BLUES FAREWELL PARTY.
                </AnnouncementText>

                <WhiteInfoText style={{ marginTop: '2rem' }}>
                    Mile High Blues has been the premier Blues dancing event in Colorado for over 15
                    years, and we are so grateful to celebrate the stories and legacies with them at
                    the close of this chapter.
                </WhiteInfoText>
                <WhiteInfoText style={{ marginTop: '2rem' }}>
                    A message from our friends at Mile High Blues, and more details regarding the
                    Farewell!
                </WhiteInfoText>

                <MHBWindowWrapper>
                    <MHBBannerImg
                        src={mhbEventBanner}
                        alt={
                            'A banner image with musicians playing and people dancing with text that reads: "Mile High Blues Farewell Party July 24, 2026 At The Get Down'
                        }
                    />

                    <MHBWindowContentWrapper>
                        <BlackInfoText>Hey there, Blues dancers!</BlackInfoText>

                        <BlackInfoText>
                            I want to invite you to dance with me one last time at my{' '}
                            <BlackInfoText
                                style={{ margin: '0' }}
                                as={'a'}
                                href={MHB_FB_EVENT_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Farewell Party.
                            </BlackInfoText>
                        </BlackInfoText>

                        <BlackInfoText>
                            On Friday, July 24, join me at{' '}
                            <BlackInfoText
                                style={{ margin: '0' }}
                                as={'a'}
                                href={MHB_FB_EVENT_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Mile High Blues Farewell Party: Celebrating Stories and Legacy at
                                The Get Down
                            </BlackInfoText>
                            . My friends at the new Blues weekender in town: The Get Down invited us
                            to celebrate with them.
                        </BlackInfoText>

                        <BlackInfoText>Make sure you:</BlackInfoText>
                        <BulletPoint
                            body={
                                <BulletText>
                                    <BulletText
                                        style={{ margin: '0' }}
                                        as={'a'}
                                        href={'https://www.thegetdown.dance/register'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Get your tickets
                                    </BulletText>
                                    {' - '}you can purchase the Farewell party as an individual
                                    ticket, or as part of the full Get Down weekend
                                </BulletText>
                            }
                        />
                        <BulletPoint
                            body={
                                <BulletText>
                                    Hit going on the{' '}
                                    <BulletText
                                        style={{ margin: '0' }}
                                        as={'a'}
                                        href={MHB_FB_EVENT_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        FB Event
                                    </BulletText>{' '}
                                    and invite your friends!
                                </BulletText>
                            }
                        />

                        <BlackInfoText style={{ fontWeight: '600', marginBottom: '4rem' }}>
                            Let's make this Farewell a night to remember!
                        </BlackInfoText>
                    </MHBWindowContentWrapper>
                </MHBWindowWrapper>
            </ContentWrapper>
        </PageWrapper>
    );
}

function BulletPoint(props: BulletPointProps) {
    const { body } = props;
    return (
        <BulletPointWrapper>
            <BulletText style={{ marginRight: '1rem' }}>•</BulletText>
            {body}
        </BulletPointWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const ContentWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    max-width: 80rem;
    width: 95%;
`;

const AnnouncementText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    font-weight: 200;
    line-height: 3rem;
    margin-top: 4rem;
    max-width: 80rem;
    text-align: center;
    width: 95%;
`;

const MHBWindowWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-top: 3rem;
    width: 90%;
`;

const MHBBannerImg = styled.img`
    height: auto;
    width: 100%;
`;

const MHBWindowContentWrapper = styled.div`
    background-color: ${Colors.white};
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const WhiteInfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    font-weight: 200;
    line-height: 3rem;
    margin: 0 1rem;
    margin-top: 2rem;
    width: 95%;
`;

const BlackInfoText = styled.p`
    color: ${Colors.black};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    font-weight: 200;
    line-height: 3rem;
    margin: 0 1rem;
    margin-top: 2rem;
    width: 95%;
`;

const BulletPointWrapper = styled.div`
    align-items: flex-start;
    display: flex;
    margin-left: 2rem;
`;

const BulletText = styled(BlackInfoText)`
    color: ${Colors.black};
    margin-top: 1rem;
    width: auto;
`;

export default MHBLanding;
