import { PageHeading, PageWrapper } from 'global/Styles';
import Colors from 'global/colors';
import ComingSoon from 'components/ComingSoon';

function Competitions() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <ComingSoon />
        </PageWrapper>
    );
}

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'COMPETITIONS';

export default Competitions;
