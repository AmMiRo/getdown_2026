import styled from 'styled-components';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ScheduleRow {
    time: string;
    description: string;
}

interface Props {
    rows: ScheduleRow[];
}

// ─── Components ──────────────────────────────────────────────────────────────

function ScheduleTable({ rows }: Props) {
    return (
        <TableWrapper>
            <StyledTable>
                <tbody>
                    {rows.map((row) => (
                        <TableRow key={row.time}>
                            <TimeCell>{row.time}</TimeCell>
                            <DescriptionCell>{row.description}</DescriptionCell>
                        </TableRow>
                    ))}
                </tbody>
            </StyledTable>
        </TableWrapper>
    );
}

// ─── Styled Components ────────────────────────────────────────────────────────

const TableWrapper = styled.div`
    width: 100%;
    overflow-x: auto;
    background: rgba(0, 0, 0, 0.15);
    padding: 1rem;
    margin-bottom: 1.5rem;
`;

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
`;

const TableRow = styled.tr`
    border-bottom: 1px solid ${Colors.pink};
    box-shadow: box-shadow: 0 1px 0 ${Colors.pink};

    &:last-of-type {
        border-bottom: none;
        box-shadow: none;
    }
`;

const TimeCell = styled.td`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 400;
    letter-spacing: 0.05em;
    padding: 1rem;
    white-space: nowrap;
    vertical-align: top;
`;

const DescriptionCell = styled.td`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 300;
    line-height: 1.6;
    padding: 1rem;
`;

export default ScheduleTable;
