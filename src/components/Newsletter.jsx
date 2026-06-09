import { useState } from 'react';

export default function Newsletter({ showToast }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmed = email.trim();
        if (!trimmed) {
            showToast('Please enter a valid email address');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
            showToast('Please enter a valid email address');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            showToast('Welcome aboard! Check your inbox.');
            setEmail('');
            setLoading(false);
        }, 1500);
    };

    return (
        <section className="newsletter section" id="contact">
            <div className="container">
                <div className="newsletter__card" data-aos="zoom-in" data-aos-duration="1000">
                    <div className="newsletter__content">
                        <span className="section__badge section__badge--light">
                            Stay Connected
                        </span>
                        <h2 className="newsletter__title">
                            Get First Access to{' '}
                            <span className="section__title-accent">Exclusive Listings</span>
                        </h2>
                        <p className="newsletter__desc">
                            Subscribe to our newsletter and be the first to know about off-market
                            properties, price drops, and expert real estate insights.
                        </p>
                        <form className="newsletter__form" onSubmit={handleSubmit}>
                            <div className="newsletter__input-wrapper">
                                <i className="ri-mail-line"></i>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="newsletter__input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn--primary"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <i className="ri-loader-4-line ri-spin"></i> Subscribing...
                                    </>
                                ) : (
                                    <>
                                        Subscribe <i className="ri-send-plane-fill"></i>
                                    </>
                                )}
                            </button>
                        </form>
                        <p className="newsletter__disclaimer">
                            No spam, ever. Unsubscribe anytime. Read our{' '}
                            <a href="#">Privacy Policy</a>.
                        </p>
                    </div>
                    <div className="newsletter__decoration">
                        <div className="newsletter__shape newsletter__shape--1"></div>
                        <div className="newsletter__shape newsletter__shape--2"></div>
                        <div className="newsletter__shape newsletter__shape--3"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}