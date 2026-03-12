import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import { Menu, X } from 'lucide-react';
import logo from 'assets/images/record_logo.png';
import Fonts from 'global/fonts';
import Colors from 'global/colors';
import Breakpoints from 'global/breakpoints';

const NAV_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Schedule', path: '/schedule' },
    { label: 'Staff', path: '/staff' },
    { label: 'Talent', path: '/talent' },
];

function Header() {
    const [visible, setVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const lastScrollY = useRef(0);
    const menuRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Removes Header when user scrolls down and adds Header when user scrolls up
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

    // Closes mobile menue when user clicks or touches outside of the menu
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

    // Close mobile menu on route change
    // setTimeout defers the sate update to the next event loop tick which moves it outside of the
    // synchronous effect execution and prevents the cascading renders warning
    useEffect(() => {
        const timer = setTimeout(() => {
            setMenuOpen(false);
        }, 0);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    const handleNavigate = (path: string) => {
        navigate(path);
        setMenuOpen(false);
    };

    return (
        <HeaderWrapper $visible={visible}>
            <HeaderInner>
                <Logo src={logo} alt="Logo" onClick={() => handleNavigate('/')} />

                <DesktopNav>
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.label}
                            $active={location.pathname === link.path}
                            onClick={() => handleNavigate(link.path)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </DesktopNav>

                <HamburgerButton onClick={() => setMenuOpen((prev) => !prev)}>
                    {!menuOpen && <Menu size={30} />}
                </HamburgerButton>
            </HeaderInner>

            {menuOpen && (
                <MobileMenu ref={menuRef}>
                    <MobileMenuTop>
                        <HamburgerButton onClick={() => setMenuOpen(false)}>
                            <X size={30} />
                        </HamburgerButton>
                    </MobileMenuTop>
                    <MobileNavLinks>
                        {NAV_LINKS.map((link, index) => (
                            <>
                                <NavLink
                                    key={link.label}
                                    $active={location.pathname === link.path}
                                    onClick={() => handleNavigate(link.path)}
                                >
                                    {link.label}
                                </NavLink>
                                {index < NAV_LINKS.length - 1 && (
                                    <MenuDivider key={`divider-${index}`} />
                                )}
                            </>
                        ))}
                    </MobileNavLinks>
                </MobileMenu>
            )}
        </HeaderWrapper>
    );
}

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

const HeaderWrapper = styled.header<{ $visible: boolean }>`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: transparent;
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
    height: 3rem;
    width: auto;
    cursor: pointer;
`;

const DesktopNav = styled.nav`
    display: flex;
    gap: 2.5rem;

    @media (max-width: ${Breakpoints.large}) {
        display: none;
    }
`;

const NavLink = styled.a<{ $active: boolean }>`
    color: ${Colors.white};
    font-family: ${Fonts.chivo};
    font-size: 1.5rem;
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

const MenuDivider = styled.hr`
    border: none;
    border-top: 1px solid ${Colors.orange};
    box-shadow:
        0 0 6px ${Colors.orange},
        0 0 12px ${Colors.orange};
    margin: 0;
    width: 100%;
`;

export default Header;
