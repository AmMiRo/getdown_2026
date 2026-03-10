import theGetDownICS from '../../../assets/documents/the_get_down.ics';
import flashSaleICS from '../../../assets/documents/flash_sale.ics';

export interface CalEventData {
    title: string;
    date: string;
    eventICS: string;
}

export const calEventsList: CalEventData[] = [
    {
        title: 'THE GET DOWN',
        date: 'JULY 24-26',
        eventICS: theGetDownICS,
    },
    {
        title: 'FLASH SALE',
        date: 'April 3-5',
        eventICS: flashSaleICS,
    },
];
