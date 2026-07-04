// ─── Types ───────────────────────────────────────────────────────────────────

export interface NavLink {
    label: string;
    path?: string;
    dropdown?: DropdownLink[];
}

export interface DropdownLink {
    label: string;
    path: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Register', path: '/register' },
    { label: 'Schedule', path: '/schedule' },
    { label: 'MHB Farewell', path: '/milehighbluesfarewell' },
    {
        label: 'Dancing',
        dropdown: [
            { label: 'Parties', path: '/dancing/parties' },
            { label: 'Workshops', path: '/dancing/workshops' },
            { label: 'Comps', path: '/dancing/comps' },
        ],
    },
    {
        label: 'Talent',
        dropdown: [
            { label: 'Instructors', path: '/talent/instructors' },
            { label: 'Music', path: '/talent/music' },
        ],
    },
    { label: 'Venues', path: '/venues' },
    // { label: 'Sponsors', path: '/sponsors' },
    { label: 'Merch', path: '/merch' },
    { label: 'Housing', path: '/housing' },
    {
        label: 'About',
        dropdown: [
            // { label: 'Org', path: '/about/org' },
            { label: 'Crew', path: '/about/crew' },
            { label: 'Policies', path: '/about/policies' },
            { label: 'FAQ', path: '/about/faq' },
            { label: 'Connect', path: '/about/connect' },
        ],
    },
];
