import { useEffect } from 'react';
import { navLinks } from '../data/data';

export default function MobileNav({ isOpen, onClose }) {
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
        return () => document.body.classList.remove('no-scroll');
    }, [isOpen]);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <>
            <div
                className={`mobile-nav-backdrop ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            ></div>
            <div className={`mobile-nav ${isOpen ? 'active' : ''}`} id="mobile-nav">
                <div className="mobile-nav__header">
                    <a href="#" className="mobile-nav__logo">
                        <i className="ri-building-4-line"></i>
                        <span>UV <span className="nav__logo-accent">Properties</span></span>
                    </a>
                    <button className="mobile-nav__close" id="mobile-nav-close" onClick={onClose} aria-label="Close menu">
                        <i className="ri-close-line"></i>
                    </button>
                </div>
                <ul className="mobile-nav__list">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="mobile-nav__link" onClick={onClose}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="mobile-nav__cta">
                    <a href="#contact" className="btn btn--primary btn--full" onClick={onClose}>
                        Get Started
                    </a>
                </div>
            </div>
        </>
    );
}