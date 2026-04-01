import theGetDownICS from 'assets/documents/the_get_down.ics';
import flashSaleICS from 'assets/documents/flash_sale.ics';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CalEvent {
    title: string;
    date: string;
    eventICS: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const CAL_EVENTS: CalEvent[] = [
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
