import ComingSoon from 'components/ComingSoon';
import { PageWrapper, PageHeading } from 'global/Styles';
import Colors from 'global/colors';

function Workshops() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <ComingSoon />
        </PageWrapper>
    );
}

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'WORKSHOPS';

export default Workshops;
