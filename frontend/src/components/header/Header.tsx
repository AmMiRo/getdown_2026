import { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_LINKS, type DropdownLink } from './header-utils';
import { Button } from 'components/Button';
import logo from 'assets/images/record_logo.png';
import Fonts from 'global/fonts';
import Colors from 'global/colors';
import Breakpoints from 'global/breakpoints';
import { TICKET_TAILOR_REGISTRATION_URL } from 'global/constants';

function Header() {
    const [visible, setVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
    const lastScrollY = useRef(0);
    const menuRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                setVisible(true);
            } else if (currentScrollY < lastScrollY.current) {
                setVisible(true);
            } else {
                setVisible(false);
                setMenuOpen(false);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent | TouchEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };

        if (menuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [menuOpen]);

    // The setState functions are wrapped in a setTimeout to defer them to the
    // next event loop tick and avoid cascading renders
    useEffect(() => {
        const timer = setTimeout(() => {
            setMenuOpen(false);
            setMobileOpenDropdown(null);
        }, 0);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <>
            <HeaderWrapper $visible={visible}>
                <HeaderInner>
                    <Link to={'/'}>
                        <Logo src={logo} alt="Neon spinning record logo" />
                    </Link>

                    <DesktopNav>
                        {NAV_LINKS.map((link) =>
                            link.dropdown ? (
                                <DropdownWrapper
                                    key={link.label}
                                    onMouseEnter={() => setOpenDropdown(link.label)}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    <DropdownTrigger
                                        $active={link.dropdown.some(
                                            (item: DropdownLink) => location.pathname === item.path
                                        )}
                                    >
                                        {link.label}
                                        <ChevronIcon
                                            size={20}
                                            $isOpen={openDropdown === link.label}
                                        />
                                    </DropdownTrigger>
                                    <DropdownMenu $open={openDropdown === link.label}>
                                        {link.dropdown.map((item: DropdownLink) => (
                                            <DropdownItem
                                                key={item.label}
                                                to={item.path}
                                                $active={location.pathname === item.path}
                                            >
                                                {item.label}
                                            </DropdownItem>
                                        ))}
                                    </DropdownMenu>
                                </DropdownWrapper>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.path!}
                                    $active={location.pathname === link.path}
                                >
                                    {link.label}
                                </NavLink>
                            )
                        )}
                    </DesktopNav>

                    <HamburgerButton onClick={() => setMenuOpen((prev) => !prev)}>
                        {!menuOpen && <Menu size={36} />}
                    </HamburgerButton>
                </HeaderInner>

                {menuOpen && (
                    <MobileMenu ref={menuRef}>
                        <MobileMenuTop>
                            <HamburgerButton onClick={() => setMenuOpen(false)}>
                                <X size={36} />
                            </HamburgerButton>
                        </MobileMenuTop>
                        <MobileNavLinks>
                            {NAV_LINKS.map((link, index) => (
                                <>
                                    {link.dropdown ? (
                                        <>
                                            <MobileDropdownTrigger
                                                key={link.label}
                                                $active={link.dropdown.some(
                                                    (item: DropdownLink) =>
                                                        location.pathname === item.path
                                                )}
                                                onClick={() =>
                                                    setMobileOpenDropdown((prev) =>
                                                        prev === link.label ? null : link.label
                                                    )
                                                }
                                            >
                                                {link.label}
                                                <ChevronIcon
                                                    size={20}
                                                    $isOpen={mobileOpenDropdown === link.label}
                                                />
                                            </MobileDropdownTrigger>
                                            {mobileOpenDropdown === link.label && (
                                                <MobileDropdownLinks>
                                                    {link.dropdown.map((item: DropdownLink) => (
                                                        <MobileDropdownItem
                                                            key={item.label}
                                                            to={item.path}
                                                            $active={
                                                                location.pathname === item.path
                                                            }
                                                        >
                                                            {item.label}
                                                        </MobileDropdownItem>
                                                    ))}
                                                </MobileDropdownLinks>
                                            )}
                                        </>
                                    ) : (
                                        <NavLink
                                            key={link.label}
                                            to={link.path!}
                                            $active={location.pathname === link.path}
                                        >
                                            {link.label}
                                        </NavLink>
                                    )}
                                    {index < NAV_LINKS.length - 1 && (
                                        <MenuDivider key={`divider-${index}`} />
                                    )}
                                </>
                            ))}
                        </MobileNavLinks>
                    </MobileMenu>
                )}
            </HeaderWrapper>

            {location.pathname === '/register' ? (
                <FloatingActionButtonExternal
                    as={'a'}
                    href={TICKET_TAILOR_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    $visible={!visible}
                    onClick={() => {}}
                    backgroundColor={Colors.darkMagenta}
                    textColor={Colors.white}
                    height={50}
                    width={175}
                >
                    {REGISTER_NOW_TEXT}
                </FloatingActionButtonExternal>
            ) : (
                <FloatingActionButtonRoute to={'/register'} $visible={!visible}>
                    {REGISTRATION_TEXT}
                </FloatingActionButtonRoute>
            )}
        </>
    );
}

// ─── Animations ───────────────────────────────────────────────────────────────

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// ─── Styled Components ────────────────────────────────────────────────────────

const HeaderWrapper = styled.header<{ $visible: boolean }>`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: ${Colors.navy};
    transition:
        transform 0.35s ease,
        opacity 0.35s ease;
    padding: 1.25rem 2.5rem;

    ${({ $visible }) =>
        $visible
            ? css`
                  transform: translateY(0);
                  opacity: 1;
              `
            : css`
                  transform: translateY(-100%);
                  opacity: 0;
              `}
`;

const HeaderInner = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const Logo = styled.img`
    height: 4rem;
    width: auto;
    cursor: pointer;
`;

const DesktopNav = styled.nav`
    display: flex;
    gap: 2.5rem;
    align-items: center;

    @media (max-width: ${Breakpoints.large}) {
        display: none;
    }
`;

const navTextStyles = css<{ $active: boolean }>`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 2rem;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    text-align: center;
    padding: 1.25rem 0;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    transition: text-shadow 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            text-shadow:
                0 0 5px ${Colors.pink},
                0 0 10px ${Colors.pink},
                0 0 15px ${Colors.pink},
                0 0 20px ${Colors.pink},
                0 0 25px ${Colors.pink};
        `}

    &:hover {
        text-shadow:
            0 0 5px ${Colors.pink},
            0 0 10px ${Colors.pink},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink},
            0 0 25px ${Colors.pink};
    }
`;

const NavLink = styled(Link)<{ $active: boolean }>`
    ${navTextStyles}
`;

const DropdownWrapper = styled.div`
    position: relative;
    display: flex;
    align-items: center;
`;

const DropdownTrigger = styled.span<{ $active: boolean }>`
    display: flex;
    align-items: center;
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: default;
    padding: 1.25rem 0;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    transition: text-shadow 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            text-shadow:
                0 0 5px ${Colors.pink},
                0 0 10px ${Colors.pink},
                0 0 15px ${Colors.pink},
                0 0 20px ${Colors.pink},
                0 0 25px ${Colors.pink};
        `}
`;

const DropdownMenu = styled.div<{ $open: boolean }>`
    position: absolute;
    top: 100%;
    left: -1rem;
    background: ${Colors.navy};
    padding: 0.75rem 0;
    min-width: 12rem;
    z-index: 1001;
    transition:
        opacity 0.2s ease,
        transform 0.2s ease;

    ${({ $open }) =>
        $open
            ? css`
                  opacity: 1;
                  transform: translateY(0);
                  pointer-events: all;
              `
            : css`
                  opacity: 0;
                  transform: translateY(-8px);
                  pointer-events: none;
              `}
`;

const DropdownItem = styled(Link)<{ $active: boolean }>`
    display: block;
    padding: 1.2rem 1.5rem;
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink};
    transition: text-shadow 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            text-shadow:
                0 0 5px ${Colors.pink},
                0 0 10px ${Colors.pink},
                0 0 15px ${Colors.pink},
                0 0 20px ${Colors.pink};
        `}

    &:hover {
        text-shadow:
            0 0 5px ${Colors.pink},
            0 0 10px ${Colors.pink},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink};
    }
`;

const HamburgerButton = styled.button`
    display: none;
    background: transparent;
    border: none;
    cursor: pointer;
    color: ${Colors.pink};
    filter: drop-shadow(0 0 6px ${Colors.pink});
    padding: 0;

    &:hover {
        filter: drop-shadow(0 0 12px ${Colors.pink});
    }

    @media (max-width: ${Breakpoints.large}) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

const MobileMenu = styled.div`
    display: none;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: ${Colors.navy};
    animation: ${slideDown} 0.3s ease forwards;
    padding: 1.25rem 2.5rem;

    @media (max-width: ${Breakpoints.large}) {
        display: flex;
    }
`;

const MobileMenuTop = styled.div`
    display: flex;
    justify-content: flex-end;
    margin-bottom: 1rem;
`;

const MobileNavLinks = styled.nav`
    display: flex;
    flex-direction: column;
    padding-bottom: 1.5rem;
`;

const MobileDropdownTrigger = styled.span<{ $active: boolean }>`
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    padding: 1.25rem 0;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink},
        0 0 15px ${Colors.pink};
    transition: text-shadow 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            text-shadow:
                0 0 5px ${Colors.pink},
                0 0 10px ${Colors.pink},
                0 0 15px ${Colors.pink},
                0 0 20px ${Colors.pink},
                0 0 25px ${Colors.pink};
        `}
`;

const MobileDropdownLinks = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 1rem;
    gap: 0.75rem;
    animation: ${slideDown} 0.2s ease forwards;
`;

const MobileDropdownItem = styled(Link)<{ $active: boolean }>`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.8rem;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    padding: 0.5rem 0;
    text-shadow:
        0 0 5px ${Colors.pink},
        0 0 10px ${Colors.pink};
    transition: text-shadow 0.2s ease;

    ${({ $active }) =>
        $active &&
        css`
            text-shadow:
                0 0 5px ${Colors.pink},
                0 0 10px ${Colors.pink},
                0 0 15px ${Colors.pink},
                0 0 20px ${Colors.pink};
        `}

    &:hover {
        text-shadow:
            0 0 5px ${Colors.pink},
            0 0 10px ${Colors.pink},
            0 0 15px ${Colors.pink},
            0 0 20px ${Colors.pink};
    }
`;

const MenuDivider = styled.hr`
    border: none;
    border-top: 1px solid ${Colors.orange};
    box-shadow:
        0 0 6px ${Colors.orange},
        0 0 12px ${Colors.orange};
    margin: 0;
    width: 100%;
`;

const ChevronIcon = styled(ChevronDown)<{ $isOpen: boolean }>`
    color: ${Colors.white};
    filter: drop-shadow(0 0 5px ${Colors.pink}) drop-shadow(0 0 10px ${Colors.pink})
        drop-shadow(0 0 15px ${Colors.pink});
    transition: transform 0.3s ease;
    transform: ${({ $isOpen }) => ($isOpen ? 'rotate(180deg)' : 'rotate(0deg)')};
    margin-left: 0.35rem;
    flex-shrink: 0;
`;

const FloatingActionButtonRoute = styled(Link)<{ $visible: boolean }>`
    align-items: center;
    background-color: ${Colors.darkMagenta};
    border: none;
    border-radius: 2.5rem;
    bottom: 2rem;
    box-shadow: none;
    color: ${Colors.white};
    cursor: pointer;
    display: flex;
    font-family: ${Fonts.chivo};
    height: 5rem;
    justify-content: center;
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};
    pointer-events: ${({ $visible }) => ($visible ? 'all' : 'none')};
    position: fixed;
    right: 2rem;
    text-align: center;
    text-decoration: none;
    transition: all 0.2s ease-in-out;
    width: 17.5rem;
    z-index: 999;

    &:hover {
        opacity: 0.9;
    }

    &:active {
        opacity: 1;
    }

    @media (min-width: ${Breakpoints.wide}) {
        bottom: 5rem;
        right: 5rem;
    }
`;

const FloatingActionButtonExternal = styled(Button)<{ $visible: boolean }>`
    border: none;
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    z-index: 999;
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};
    pointer-events: ${({ $visible }) => ($visible ? 'all' : 'none')};
    transition: opacity 0.35s ease;

    @media (min-width: ${Breakpoints.wide}) {
        bottom: 5rem;
        right: 5rem;
    }
`;

// ─── Constants ───────────────────────────────────────────────────────────────

const REGISTRATION_TEXT = 'REGISTRATION';

const REGISTER_NOW_TEXT = 'REGISTER NOW';

export default Header;
