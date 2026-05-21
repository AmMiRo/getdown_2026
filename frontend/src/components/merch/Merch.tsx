import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { MERCH_STORE_URL } from 'global/constants';
import { type MerchItemData, MERCH_LIST } from './merch-utils';

// ─── Components ──────────────────────────────────────────────────────────────

function Merch() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>{HEADING_TEXT}</PageHeading>

            <LinkText
                as="a"
                href={MERCH_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                color={Colors.pink}
                style={{ alignItems: 'center', display: 'flex', justifyContent: 'center' }}
            >
                {MERCH_STORE_LINK_TEXT}
            </LinkText>

            <MerchListWrapper>
                {MERCH_LIST.map((merchItem: MerchItemData) => (
                    <MerchItem
                        title={merchItem.title}
                        subtitle={merchItem.subtitle}
                        imgs={merchItem.imgs}
                        imgDescription={merchItem.imgDescription}
                        price={merchItem.price}
                        description={merchItem.description}
                    />
                ))}
            </MerchListWrapper>
        </PageWrapper>
    );
}

function MerchItem(props: MerchItemData) {
    const { title, subtitle, imgs, imgDescription, price, description } = props;

    return (
        <MerchItemWrapper>
            <MerchTitleText>{title}</MerchTitleText>
            <MerchImg src={imgs[0]} alt={`Image of ${imgDescription}`} />
            <MerchSubTitle>{subtitle}</MerchSubTitle>
            <MerchPrice>{price}</MerchPrice>
        </MerchItemWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const LinkText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.2rem;
    margin-top: 2.2rem;
`;

const MerchListWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 3rem;
    max-width: 46rem;
    padding: 0 1rem;
    width: 100%;
`;

const MerchItemWrapper = styled.div`
    width: 20rem;
`;

const MerchTitleText = styled.h3``;

const MerchImg = styled.img`
    width: 100%;
`;

const MerchSubTitle = styled.h4``;

const MerchPrice = styled.p``;

// ─── Constants ───────────────────────────────────────────────────────────────

const HEADING_TEXT = 'MERCH';

const MERCH_STORE_LINK_TEXT = 'GET OUR MERCH';

export default Merch;
