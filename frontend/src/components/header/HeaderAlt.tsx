import { useState, useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';
import { Button } from '../Button';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import Breakpoints from 'global/breakpoints';

const SplashHeader = () => {
    const [floatingVisible, setFloatingVisible] = useState(false);
    const headerRef = useRef<HTMLElement>(null);

    // In mobile view this sets the floating visible to true whenever the page is scrolled past the bottom of the header
    useEffect(() => {
        const handleScroll = () => {
            if (headerRef.current) {
                const headerBottom = headerRef.current.getBoundingClientRect().bottom;
                setFloatingVisible(headerBottom <= 0);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <HeaderWrapper ref={headerRef}>
                <Heading>{HEADING_TEXT}</Heading>
                <Subheading>
                    {SUBHEADING_TEXT}
                    <LinkAnchor href="#get-reminders-section">{LINK_TEXT}</LinkAnchor>
                </Subheading>
            </HeaderWrapper>

            <FloatingButton
                $visible={floatingVisible}
                onClick={() => {}}
                backgroundColor={Colors.darkMagenta}
                textColor={Colors.white}
                height={40}
                width={150}
            >
                <LinkAnchor href="#get-reminders-section">{LINK_TEXT}</LinkAnchor>
            </FloatingButton>
        </>
    );
};

const HeaderWrapper = styled.header`
    align-items: center;
    background: ${Colors.darkMagenta};
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    left: 0;
    padding: 1.6rem 0;
    position: sticky;
    right: 0;
    top: 0;
    z-index: 1000;

    @media (max-width: ${Breakpoints.large}) {
        position: relative;
    }
`;

const Heading = styled.h1`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    text-align: center;
    text-decoration: none;
`;

const Subheading = styled.h2`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    text-align: center;
    text-decoration: none;
`;

const FloatingButton = styled(Button)<{ $visible: boolean }>`
    border: none;
    display: none;
    position: fixed;
    right: 1rem;
    top: 1rem;
    transition: opacity 0.3s ease;
    z-index: 900;

    ${({ $visible }) =>
        $visible
            ? css`
                  opacity: 1;
              `
            : css`
                  opacity: 0;
                  pointer-events: none;
              `}

    @media (max-width: ${Breakpoints.large}) {
        align-items: center;
        display: flex;
        justify-content: center;
    }
`;

const LinkAnchor = styled.a`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    text-align: center;
    text-decoration: none;
`;

const HEADING_TEXT = 'SAVE THE DATE';

const SUBHEADING_TEXT = 'MORE INFO COMING SOON - ';

const LINK_TEXT = 'GET REMINDERS';

export default SplashHeader;
