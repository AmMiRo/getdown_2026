import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface VenueProps {
    heading: string;
    name: string;
    venueURL: string;
    address: string;
    mapURL: string;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Venues() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>
            {VENUES.map((venue, index) => (
                <Venue
                    key={index}
                    heading={venue.heading}
                    name={venue.name}
                    venueURL={venue.venueURL}
                    address={venue.address}
                    mapURL={venue.mapURL}
                />
            ))}
        </PageWrapper>
    );
}

function Venue(props: VenueProps) {
    const { heading, name, venueURL, address, mapURL } = props;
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

const VENUES = [
    {
        heading: 'All Event Workshops and Parties',
        name: 'The Avalon Ballroom',
        venueURL: AVALON_BALLROOM_URL,
        address: '6185 Arapahoe Rd., Boulder, CO 80303',
        mapURL: AVALON_BALLROOM_MAP_URL,
    },
    {
        heading: "Pre-Game at Shimmy Shakin' Blues",
        name: 'Denver Turnverein',
        venueURL: DEN_TURN_URL,
        address: '1570 N Clarkson St, Denver, CO 80218',
        mapURL: DEN_TURN_MAP_URL,
    },
    {
        heading: 'After-Party at Mojo Monday',
        name: '11th Avenue Hostel',
        venueURL: HOSTEL_URL,
        address: '1112 N Broadway, Denver, CO 80203',
        mapURL: HOSTEL_MAP_URL,
    },
];

export default Venues;
