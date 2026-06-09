import { useState } from 'react';
import { heroStats } from '../data/data';
import { useCounter } from '../hooks/useCounter';

function StatItem({ target, suffix, label, trigger }) {
    const count = useCounter(target, trigger);
    return (
        <div className="hero__stat">
            <span className="hero__stat-number">{count.toLocaleString()}{suffix}</span>
            <span className="hero__stat-label">{label}</span>
        </div>
    );
}

export default function Hero() {
    const [activeTab, setActiveTab] = useState('buy');
    const tabs = ['buy', 'rent', 'sale'];

    const handleSearch = () => {
        const input = document.querySelector('.hero-search__input');
        if (!input) return;
        const query = input.value.trim();
        if (!query) {
            window.showToast?.('Please enter a location or select filters');
            return;
        }
        window.showToast?.(`Searching ${activeTab} properties...`);
    };

    return (
        <section className="hero" id="home">
            <div className="hero__overlay"></div>
            <div className="hero__video-wrapper">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="hero__video"
                    poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
                >
                    <source
                        src="https://player.vimeo.com/external/588136952.hd.mp4?s=5d5f1c5a3c5c5c5c5c5c5c5c5c5c5c5c5c&profile_id=175"
                        type="video/mp4"
                    />
                </video>
            </div>
            <div className="hero__fallback-img"></div>

            <div className="hero__content container">
                <span className="hero__badge" data-aos="fade-down" data-aos-duration="800">
                    <i className="ri-sparkling-line"></i> Trusted by 50,000+ Families
                </span>
                <h1 className="hero__title" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
                    Discover Your <br />
                    <span className="hero__title-italic">Next Chapter</span>
                </h1>
                <p className="hero__desc" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
                    Unlock the door to extraordinary living. Explore handpicked properties that blend timeless elegance with modern comfort.
                </p>

                <div className="hero__stats" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
                    {heroStats.map((stat, i) => (
                        <StatItem key={i} {...stat} trigger={true} />
                    ))}
                </div>

                <div className="hero-search" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                    <div className="hero-search__tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                className={`hero-search__tab ${activeTab === tab ? 'active' : ''}`}
                                data-tab={tab}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="hero-search__body">
                        <div className="hero-search__field">
                            <i className="ri-map-pin-line"></i>
                            <input
                                type="text"
                                placeholder="City, neighborhood, or ZIP"
                                className="hero-search__input"
                            />
                        </div>
                        <div className="hero-search__field">
                            <i className="ri-home-4-line"></i>
                            <select className="hero-search__select">
                                <option value="">Property Type</option>
                                <option value="house">House</option>
                                <option value="apartment">Apartment</option>
                                <option value="villa">Villa</option>
                                <option value="penthouse">Penthouse</option>
                                <option value="studio">Studio</option>
                            </select>
                        </div>
                        <div className="hero-search__field">
                            <i className="ri-money-dollar-circle-line"></i>
                            <select className="hero-search__select">
                                <option value="">Price Range</option>
                                <option value="0-100k">$0 – $100,000</option>
                                <option value="100k-300k">$100k – $300k</option>
                                <option value="300k-500k">$300k – $500k</option>
                                <option value="500k-1m">$500k – $1M</option>
                                <option value="1m+">$1M+</option>
                            </select>
                        </div>
                        <button className="hero-search__btn btn btn--primary" onClick={handleSearch}>
                            <i className="ri-search-line"></i> Search
                        </button>
                    </div>
                </div>
            </div>

            <a href="#properties" className="hero__scroll" aria-label="Scroll down">
                <span>Scroll</span>
                <div className="hero__scroll-line"></div>
            </a>
        </section>
    );
}