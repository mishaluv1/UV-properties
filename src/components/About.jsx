export default function About() {
    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="about__grid">
                    <div className="about__media" data-aos="fade-right" data-aos-duration="1000">
                        <div className="about__img-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700&q=80"
                                alt="Luxury property interior"
                                className="about__img"
                                loading="lazy"
                            />
                            <div className="about__experience">
                                <span className="about__experience-number">25+</span>
                                <span className="about__experience-label">
                                    Years of<br />Excellence
                                </span>
                            </div>
                        </div>
                        <div className="about__img-secondary">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                                alt="Property exterior"
                                className="about__img"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    <div className="about__content" data-aos="fade-left" data-aos-duration="1000">
                        <span className="section__badge">Why UV Properties</span>
                        <h2 className="section__title">
                            We Don't Just Sell Homes,{' '}
                            <span className="section__title-accent">We Curate Lifestyles</span>
                        </h2>
                        <p className="about__text">
                            With over two decades of experience in luxury real estate, UV Properties has redefined
                            what it means to find the perfect home. Our bespoke approach combines cutting-edge
                            technology with a human touch, ensuring every client walks through the right door.
                        </p>

                        <div className="about__features">
                            <div className="about__feature">
                                <div className="about__feature-icon"><i className="ri-shield-check-line"></i></div>
                                <div>
                                    <h4>Verified Listings</h4>
                                    <p>Every property is rigorously vetted by our expert team.</p>
                                </div>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon"><i className="ri-customer-service-2-line"></i></div>
                                <div>
                                    <h4>Dedicated Concierge</h4>
                                    <p>Personal agent assigned to guide you from search to closing.</p>
                                </div>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon"><i className="ri-funds-line"></i></div>
                                <div>
                                    <h4>Smart Valuation</h4>
                                    <p>AI-powered pricing insights for the best investment decisions.</p>
                                </div>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon"><i className="ri-secure-payment-line"></i></div>
                                <div>
                                    <h4>Secure Transactions</h4>
                                    <p>End-to-end encrypted closing process with zero hidden fees.</p>
                                </div>
                            </div>
                        </div>

                        <a href="#contact" className="btn btn--primary">
                            Schedule a Consultation <i className="ri-arrow-right-up-line"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}