// ─── Types ───────────────────────────────────────────────────────────────────

export interface ClassInfo {
    level: string;
    instructors: string;
}

export interface ScheduleRow {
    time: string;
    ballroom: ClassInfo;
    sodalHall: ClassInfo;
    bts: ClassInfo;
    northHall: ClassInfo;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const SATURDAY_CLASSES = [
    {
        time: '11:15 am - 12:30 pm',
        ballroom: { level: 'All Levels', instructors: 'Cyle Dixon' },
        sodalHall: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
        bts: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
        northHall: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
    },
    {
        time: '2:00 pm - 3:15 pm',
        ballroom: { level: 'All Levels', instructors: 'Krystal, Adam, Connie, & Cyle' },
        sodalHall: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
        bts: { level: 'Level 1', instructors: 'Gwen & Amos' },
        northHall: { level: 'Level 2', instructors: 'Jenny & Tim' },
    },
    {
        time: '3:30 pm - 4:45 pm',
        ballroom: { level: 'Level 1', instructors: 'Gwen & Tim' },
        sodalHall: { level: 'All Levels', instructors: 'Connie & Amos' },
        bts: { level: 'All Levels', instructors: 'Jenny & Jae' },
        northHall: { level: 'Level 2', instructors: 'Krystal & Adam' },
    },
];

export const SUNDAY_CLASSES = [
    {
        time: '1:30 pm - 2:45 pm',
        ballroom: { level: 'All Levels', instructors: 'Jenny & Tim' },
        sodalHall: { level: 'Level 1', instructors: 'Gwen & Amos' },
        bts: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
        northHall: { level: 'Level 2', instructors: 'Krystal & Adam' },
    },
    {
        time: '3:00 pm - 4:15 pm',
        ballroom: { level: 'Level 1', instructors: 'Krystal & Adam' },
        sodalHall: { level: 'All Levels', instructors: 'Jenny & Jae' },
        bts: { level: 'All Levels', instructors: 'Tim' },
        northHall: { level: 'Level 2', instructors: 'Gwen & Amos' },
    },
    {
        time: '4:30 pm - 5:45 pm',
        ballroom: { level: 'All Levels', instructors: 'Gwen & Amos' },
        sodalHall: { level: 'NO CLASS', instructors: 'ROOM UNAVAILABLE' },
        bts: { level: 'Level 1', instructors: 'Krystal & Adam' },
        northHall: { level: 'Level 2', instructors: 'Jenny & Tim' },
    },
];
