import styled from 'styled-components';
import { PageWrapper, PageHeading, NeonText } from 'global/Styles';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import { type MerchItemData, MERCH_LIST } from './merch-utils';
import sizeChartJacket from 'assets/images/merch/size_chart_jacket.jpg';

// ─── Components ──────────────────────────────────────────────────────────────

function Merch() {
    return (
        <PageWrapper>
            <PageHeading color={Colors.pink}>MERCH</PageHeading>

            <MerchInfoText color={Colors.pink}>MERCH ORDERS HAVE CLOSED</MerchInfoText>
            <MerchInfoSubtext>A limited inventory will be available at the event.</MerchInfoSubtext>

            <MerchListWrapper>
                {MERCH_LIST.map((merchItem: MerchItemData, index) => (
                    <MerchItem
                        key={index}
                        title={merchItem.title}
                        subtitle={merchItem.subtitle}
                        imgs={merchItem.imgs}
                        imgDescription={merchItem.imgDescription}
                        price={merchItem.price}
                        description={merchItem.description}
                    />
                ))}
            </MerchListWrapper>

            <MerchTitleText
                id="sizing_chart"
                color={Colors.orange}
                style={{ height: 'auto', marginTop: '5rem' }}
            >
                SIZING CHART FOR BOMBER JACKETS
            </MerchTitleText>
            <MerchSubTitle style={{ marginTop: '2rem' }}>
                THERE IS NO DIFFERENCE IN FIT OR STYLE BETWEEN "MEN" AND "WOMEN" SIZES
            </MerchSubTitle>
            <MerchSubTitle>(SIZE REFERENCE PROVIDED BY MANUFACTURER)</MerchSubTitle>
            <SizeChartImg
                src={sizeChartJacket}
                alt={'Image of a sizing chart for the bomber jackets'}
            />
        </PageWrapper>
    );
}

function MerchItem(props: MerchItemData) {
    const { title, subtitle, imgs, imgDescription, price, description } = props;

    return (
        <MerchItemWrapper>
            <MerchTitleText color={Colors.orange}>
                {title}
                <MerchPrice as="span" color={Colors.pink}>
                    {price}
                </MerchPrice>
            </MerchTitleText>

            <MerchImgWrapper>
                <MerchImg src={imgs[0]} alt={`Image of ${imgDescription}`} />
            </MerchImgWrapper>
            <MerchSubTitle>{subtitle}</MerchSubTitle>
            <MerchSubTitle>{description}</MerchSubTitle>
        </MerchItemWrapper>
    );
}

// ─── Styled Components ───────────────────────────────────────────────────────

const MerchInfoText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 3.2rem;
    margin: 0 0.5rem;
    margin-top: 3.6rem;
    text-align: center;
    width: 90%;
`;

export const MerchInfoSubtext = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    text-align: center;
    width: 90%;
`;

const MerchListWrapper = styled.div`
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 3rem;
    max-width: 60rem;
    padding: 0 1rem;
    width: 100%;
`;

const MerchItemWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-bottom: 3rem;
    width: 24rem;
`;

const MerchTitleText = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
    height: 7.5rem;
    text-align: center;
`;

const MerchPrice = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 2.4rem;
`;

const MerchImgWrapper = styled.div`
    align-items: center;
    background: ${Colors.white};
    border-radius: 10px;
    box-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink},
        0 0 20px ${Colors.pink};
    display: flex;
    flex-wrap: wrap;
    height: 20rem;
    justify-content: space-around;
    margin: 1.6rem 0;
    padding: 0.5rem;
    width: 20rem;
`;

const MerchImg = styled.img`
    max-height: 100%;
    max-width: 100%;
`;

const MerchSubTitle = styled.h4`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    line-height: 1.8rem;
    margin-bottom: 2rem;
    text-align: center;
`;

const SizeChartImg = styled.img`
    max-width: 100%;
    padding: 1rem;
`;

export default Merch;
