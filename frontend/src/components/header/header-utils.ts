// ******************** Types ********************
export interface NavLink {
    label: string;
    path: string;
}

// ******************** constants ********************
export const NAV_LINKS: NavLink[] = [
    {
        label: 'Home',
        path: '/',
    },
    {
        label: 'Talent',
        path: '/talent',
    },
    {
        label: 'Venues',
        path: '/venues',
    },
    {
        label: 'Schedule',
        path: '/schedule',
    },
    {
        label: 'About',
        path: '/about',
    },
    {
        label: 'Register',
        path: '/register',
    },
];
