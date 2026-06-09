export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <a href="#" className="footer__logo">
                            <i className="ri-building-4-line"></i>
                            <span>
                                UV <span className="nav__logo-accent">Properties</span>
                            </span>
                        </a>
                        <p className="footer__desc">
                            Redefining luxury real estate with innovation, integrity, and an
                            unwavering commitment to our clients.
                        </p>
                        <div className="footer__socials">
                            <a href="#" aria-label="Facebook">
                                <i className="ri-facebook-fill"></i>
                            </a>
                            <a href="#" aria-label="Twitter">
                                <i className="ri-twitter-x-fill"></i>
                            </a>
                            <a href="#" aria-label="Instagram">
                                <i className="ri-instagram-fill"></i>
                            </a>
                            <a href="#" aria-label="LinkedIn">
                                <i className="ri-linkedin-fill"></i>
                            </a>
                            <a href="#" aria-label="YouTube">
                                <i className="ri-youtube-fill"></i>
                            </a>
                        </div>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Quick Links</h4>
                        <ul className="footer__links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#properties">Properties</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#agents">Agents</a></li>
                            <li><a href="#blog">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Services</h4>
                        <ul className="footer__links">
                            <li><a href="#">Buy a Home</a></li>
                            <li><a href="#">Sell a Home</a></li>
                            <li><a href="#">Rent a Home</a></li>
                            <li><a href="#">Property Valuation</a></li>
                            <li><a href="#">Mortgage Calculator</a></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Contact</h4>
                        <ul className="footer__contact">
                            <li>
                                <i className="ri-map-pin-line"></i> 123 Luxury Lane, Suite 500
                                <br />
                                Beverly Hills, CA 90210
                            </li>
                            <li>
                                <i className="ri-phone-line"></i>{' '}
                                <a href="tel:+15551234567">+1 (555) 123-4567</a>
                            </li>
                            <li>
                                <i className="ri-mail-line"></i>{' '}
                                <a href="mailto:hello@uvproperties.com">
                                    hello@uvproperties.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; 2026 UV Properties. All rights reserved.</p>
                    <div className="footer__bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}