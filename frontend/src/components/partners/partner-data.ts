import mhbLogo from 'assets/images/partners/mile_high_blues_logo.png';
import freedleLogo from 'assets/images/partners/freedle_&_associates_logo.png';
import platteRiverLogo from 'assets/images/partners/platte_river_mortgage_logo.png';
import swivellsLogo from 'assets/images/partners/swivells_logo.png';
import juniperGoodsLogo from 'assets/images/partners/juniper_goods _logo.png';
import devonRowlandPhotographyLogo from 'assets/images/partners/devon_rowland_photography.png';
import bbqLogo from 'assets/images/partners/big_belly_brothers_bbq_logo.png';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface PartnerData {
    name: string;
    url: string;
    img: string;
    description_1: string;
    description_2?: string;
    description_3?: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const PARTNERS_LIST: PartnerData[] = [
    {
        name: 'Mile High Blues',
        url: 'https://www.milehighblues.com/',
        img: mhbLogo,
        description_1: 'From Roots to Rhythm, the Blues Legacy Lives On',
        description_2:
            'Dance with us one last time at our Farewell Party on Friday night at The Get Down.',
    },
    {
        name: 'Freedle & Associates Real Estate',
        url: 'https://www.gofreedle.com/team/jake-freedle',
        img: freedleLogo,
        description_1:
            'Jake Freedle has been helping you find your place in Denver with trusted guidance, thoughtful planning, and confidence every step of the way.',
        description_2:
            'Find Jake at The Get Down manning the registration desk, serving up an ice cream cone, or getting down on the dance floor!',
    },
    {
        name: 'Platte River Mortgage',
        url: 'https://www.platterivermortgage.com/our-team/jayne-bail/',
        img: platteRiverLogo,
        description_1:
            'Jayne Bail with Platte River Mortgage is a proud sponsor of The Get Down and The Triplestep',
    },
    {
        name: 'Swivells Dance Shoes',
        url: 'https://swivells.com/en?bg_ref=1LN3Cgq6a9',
        img: swivellsLogo,
        description_1: 'Swivells, ultra-comfortable swing dance shoes.',
        description_2:
            'Visit our Try-on Shoe Stand at The Get Down on Saturday 7/25 from 10am-2pm.',
        description_3: 'Use code THEGETDOWN15 to get $15 off.',
    },
    {
        name: 'Juniper Goods',
        url: 'https://junipergoods.co/',
        img: juniperGoodsLogo,
        description_1: 'A boutique of small, slow, considered things.',
        description_2:
            'Grab a complimentary cup of coffee and visit our pop-up boutique at The Get Down on Saturday 7/25 from 10am-2pm.',
    },
    {
        name: 'Devon Rowland Photography',
        url: 'https://devonrowland.com/',
        img: devonRowlandPhotographyLogo,
        description_1:
            'Devon has been dancing and photographing dance events across the country for more than a decade.',
        description_2:
            "They'll be snapping photos all throughout the weekend, and will have hi-res copies available for sale for all attendees!",
    },
    {
        name: 'Big Belly Brothers BBQ',
        url: 'https://www.bigbellybrothersbbq.com/',
        img: bbqLogo,
        description_1: "Denver's Best Smoked BBQ",
        description_2:
            'Get a plate from the food truck at The Avalon Ballroom Saturday 7/25 10am-2pm.',
    },
];
