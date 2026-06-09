import { useState } from 'react';
import { properties } from '../data/data';
import PropertyCard from './PropertyCard';

const filterChips = [
    { value: 'all', label: 'All', icon: null },
    { value: 'house', label: 'Houses', icon: 'ri-home-3-line' },
    { value: 'apartment', label: 'Apartments', icon: 'ri-building-line' },
    { value: 'villa', label: 'Villas', icon: 'ri-home-8-line' },
    { value: 'penthouse', label: 'Penthouses', icon: 'ri-vip-crown-line' },
];

export default function Properties({ onQuickView, showToast }) {
    const [filter, setFilter] = useState('all');

    const filteredProps = filter === 'all'
        ? properties
        : properties.filter((p) => p.category === filter);

    const handleLoadMore = () => {
        const btn = document.getElementById('load-more-btn');
        if (!btn) return;
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Loading...';
        btn.disabled = true;
        setTimeout(() => {
            showToast('Showing all available properties');
            btn.innerHTML = orig;
            btn.disabled = false;
            btn.style.display = 'none';
        }, 1200);
    };

    return (
        <section className="properties section" id="properties">
            <div className="container">
                <div className="section__header" data-aos="fade-up" data-aos-duration="800">
                    <span className="section__badge">Featured Properties</span>
                    <h2 className="section__title">
                        Handpicked <span className="section__title-accent">For You</span>
                    </h2>
                    <p className="section__desc">
                        Explore our curated selection of premium properties, each one a masterpiece of design and location.
                    </p>
                </div>

                <div className="filter-chips" data-aos="fade-up" data-aos-duration="800">
                    {filterChips.map((chip) => (
                        <button
                            key={chip.value}
                            className={`filter-chip ${filter === chip.value ? 'active' : ''}`}
                            data-filter={chip.value}
                            onClick={() => setFilter(chip.value)}
                        >
                            {chip.icon && <i className={chip.icon}></i>}
                            {chip.label}
                        </button>
                    ))}
                </div>

                <div className="property-grid" id="property-grid">
                    {filteredProps.map((property, i) => (
                        <div
                            key={property.id}
                            data-aos="fade-up"
                            data-aos-duration="800"
                            data-aos-delay={i * 100 > 300 ? 0 : i * 100}
                        >
                            <PropertyCard property={property} onQuickView={onQuickView} />
                        </div>
                    ))}
                </div>

                <div className="section__cta" data-aos="fade-up" data-aos-duration="800">
                    <button className="btn btn--outline" id="load-more-btn" onClick={handleLoadMore}>
                        View All Properties <i className="ri-arrow-right-line"></i>
                    </button>
                </div>
            </div>
        </section>
    );
}