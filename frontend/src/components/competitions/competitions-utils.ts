// ─── Types ───────────────────────────────────────────────────────────────────

export interface Comp {
    name: string;
    description: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const COMPS: Comp[] = [
    {
        name: 'The Showdown',
        description:
            'Enter and compete as a partnership. Bring the best you and a practice partner have and get ready to throw down.',
    },
    {
        name: 'The Mixer',
        description:
            "Enter this comp as an individual, and let the chemistry of a little bit of chaos take the stage with you as you're paired with a random partner, random song.",
    },
];
