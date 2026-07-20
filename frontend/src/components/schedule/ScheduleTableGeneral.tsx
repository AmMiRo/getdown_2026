import styled from 'styled-components';
import { type GeneralScheduleRow } from './schedule-content';
import Colors from 'global/colors';
import Fonts from 'global/fonts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Props {
    rows: GeneralScheduleRow[];
}

// ─── Components ──────────────────────────────────────────────────────────────

function ScheduleTable({ rows }: Props) {
    return (
        <TableWrapper>
            <StyledTable>
                <tbody>
                    {rows.map((row: GeneralScheduleRow, index) => (
                        <TableRow key={index}>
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
    font-size: 1.4rem;
    font-weight: 200;
    // letter-spacing: 0.05em;
    padding-top: 1rem;
    white-space: nowrap;
    vertical-align: top;
    line-height: 2.2rem;
`;

const DescriptionCell = styled.td`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    font-weight: 300;
    line-height: 1.6rem;
    padding: 1rem;
`;

export default ScheduleTable;
