import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface VenueDetails {
    heading: string;
    name: string;
    venueURL: string;
    address: string;
    mapURL: string;
    offerings: string;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Venues() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>
            {VENUES.map((venue: VenueDetails, index) => (
                <Venue
                    key={index}
                    heading={venue.heading}
                    name={venue.name}
                    venueURL={venue.venueURL}
                    address={venue.address}
                    mapURL={venue.mapURL}
                    offerings={venue.offerings}
                />
            ))}
        </PageWrapper>
    );
}

function Venue(props: VenueDetails) {
    const { heading, name, venueURL, address, mapURL, offerings } = props;
    return (
        <>
            <VenueHeading color={Colors.orange}>{heading}</VenueHeading>
            <NeonInfoText
                color={Colors.pink}
                as={'a'}
                href={venueURL}
                target="_blank"
                rel="noopener noreferrer"
            >
                {name}
            </NeonInfoText>
            <InfoText as={'a'} href={mapURL} target="_blank" rel="noopener noreferrer">
                {address}
            </InfoText>
            <InfoText>{offerings}</InfoText>
        </>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const VenueHeading = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    margin-bottom: 2rem;
    margin-top: 7rem;
    text-align: center;
    width: 90%;
`;

const NeonInfoText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    margin-top: 1rem;
    text-align: center;
`;

const InfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    margin-top: 1rem;
    text-align: center;
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'VENUES';

const AVALON_BALLROOM_URL = 'https://boulderdance.org/';

const AVALON_BALLROOM_MAP_URL = 'https://maps.app.goo.gl/1ffuFj8Q3Fo3vSUD9';

const DEN_TURN_URL = 'https://www.denverturnverein.com/';

const DEN_TURN_MAP_URL = 'https://maps.app.goo.gl/wmYtCxXHMrayQKeAA';

const HOSTEL_URL = 'https://www.11thavenuehostel.com/';

const HOSTEL_MAP_URL = 'https://maps.app.goo.gl/3cD3qvRu21xmjW3SA';

const VENUES: VenueDetails[] = [
    {
        heading: 'All Event Workshops and Parties',
        name: 'The Avalon Ballroom',
        venueURL: AVALON_BALLROOM_URL,
        address: '6185 Arapahoe Rd., Boulder, CO 80303',
        mapURL: AVALON_BALLROOM_MAP_URL,
        offerings: '(BYOB)',
    },
    {
        heading: "Pre-Game at Shimmy Shakin' Blues",
        name: 'Denver Turnverein',
        venueURL: DEN_TURN_URL,
        address: '1570 N Clarkson St, Denver, CO 80218',
        mapURL: DEN_TURN_MAP_URL,
        offerings: '(Bar located in the main floor ballroom)',
    },
    {
        heading: 'After-Party at Mojo Monday',
        name: '11th Avenue Hostel',
        venueURL: HOSTEL_URL,
        address: '1112 N Broadway, Denver, CO 80203',
        mapURL: HOSTEL_MAP_URL,
        offerings: '(Ice cream, tea, and coffe located in the lobby)',
    },
];

export default Venues;
