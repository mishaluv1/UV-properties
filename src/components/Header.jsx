import { useState, useEffect } from 'react';
import { navLinks } from '../data/data';

export default function Header({ activeSection, onMobileOpen }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.pageYOffset > 80);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
            <nav className="nav container">
                <a href="#" className="nav__logo">
                    <i className="ri-building-4-line"></i>
                    <span>UV <span className="nav__logo-accent">Properties</span></span>
                </a>

                <ul className="nav__list" id="nav-list">
                    {navLinks.map((link) => (
                        <li className="nav__item" key={link.href}>
                            <a
                                href={link.href}
                                className={`nav__link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="nav__actions">
                    <button className="nav__search-toggle" id="search-toggle" aria-label="Search">
                        <i className="ri-search-line"></i>
                    </button>
                    <a href="#properties" className="btn btn--nav">Explore Now</a>
                    <button
                        className="nav__toggle"
                        id="nav-toggle"
                        aria-label="Toggle menu"
                        onClick={onMobileOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>
        </header>
    );
}