import styled from 'styled-components';
import { type ScheduleRow, type ClassInfo } from './scheduleTableClasses-utils';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface TableProps {
    rows: ScheduleRow[];
}

interface CellProps {
    classInfo: ClassInfo;
}

// ─── Component ────────────────────────────────────────────────────────────────

function ClassScheduleTable(props: TableProps) {
    const { rows } = props;

    return (
        <TableWrapper>
            <StyledTable>
                <thead>
                    <tr>
                        <HeaderCell scope="col">Time</HeaderCell>
                        <HeaderCell scope="col">Main Ballroom</HeaderCell>
                        <HeaderCell scope="col">Sodal Hall</HeaderCell>
                        <HeaderCell scope="col">Boulder Tango Studio</HeaderCell>
                        <HeaderCell scope="col">North Hall</HeaderCell>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row: ScheduleRow, index) => (
                        <TableRow key={index}>
                            <TimeCell>{row.time}</TimeCell>
                            <TableCell>
                                <CellContent classInfo={row.ballroom} />
                            </TableCell>
                            <TableCell>
                                <CellContent classInfo={row.sodalHall} />
                            </TableCell>
                            <TableCell>
                                <CellContent classInfo={row.bts} />
                            </TableCell>
                            <TableCell>
                                <CellContent classInfo={row.northHall} />
                            </TableCell>
                        </TableRow>
                    ))}
                </tbody>
            </StyledTable>
        </TableWrapper>
    );
}

function CellContent({ classInfo }: CellProps) {
    const { level, instructors } = classInfo;

    return (
        <ClassWrapper>
            <ClassInfoText>{level}</ClassInfoText>
            <ClassInfoText>{instructors}</ClassInfoText>
        </ClassWrapper>
    );
}

// ─── Styled Components ────────────────────────────────────────────────────────

const TableWrapper = styled.div`
    max-width: 80rem;
    overflow-x: auto;
    width: 90%;
`;

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
`;

const HeaderCell = styled.th`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.5rem;
    font-weight: 500;
    min-width: 12rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    text-align: left;
    padding: 0.75rem 1rem;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    border-bottom: 1px solid ${Colors.pink};
    box-shadow: 0 1px 0 ${Colors.pink};
`;

const TableRow = styled.tr`
    border-bottom: 1px solid ${Colors.pink};
    box-shadow: 0 1px 0 ${Colors.pink};

    &:last-of-type {
        border-bottom: none;
        box-shadow: none;
    }
`;

const TimeCell = styled.td`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.2rem;
    font-weight: 400;
    letter-spacing: 0.05em;
    padding: 1rem;
    white-space: nowrap;
    vertical-align: top;
`;

const TableCell = styled.td`
    // padding: 0.5rem;
`;

const ClassWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

const ClassInfoText = styled.p`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 300;
    line-height: 1.6;
    padding: 0.5rem;
    text-align: center;
`;

export default ClassScheduleTable;
