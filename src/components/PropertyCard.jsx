export default function PropertyCard({ property, onQuickView }) {
    return (
        <article className="property-card" data-category={property.category}>
            <div className="property-card__img-wrapper">
                <img
                    src={property.img}
                    alt={property.title}
                    className="property-card__img"
                    loading="lazy"
                />
                <div className="property-card__badges">
                    {property.badges.map((badge, i) => (
                        <span key={i} className={`property-card__badge property-card__badge--${badge.class}`}>
                            {badge.label}
                        </span>
                    ))}
                </div>
                <button className="property-card__fav" aria-label="Add to favorites">
                    <i className="ri-heart-line"></i>
                    <i className="ri-heart-fill"></i>
                </button>
                <div className="property-card__overlay-actions">
                    <button
                        className="btn btn--sm btn--white"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onQuickView(property);
                        }}
                    >
                        <i className="ri-eye-line"></i> Quick View
                    </button>
                </div>
            </div>
            <div className="property-card__body">
                <div className="property-card__price">{property.price}</div>
                <h3 className="property-card__title">{property.title}</h3>
                <p className="property-card__location">
                    <i className="ri-map-pin-line"></i> {property.location}
                </p>
                <div className="property-card__features">
                    <span><i className="ri-hotel-bed-line"></i> {property.beds} Beds</span>
                    <span><i className="ri-drop-line"></i> {property.baths} Baths</span>
                    <span><i className="ri-aspect-ratio-line"></i> {property.sqft} sqft</span>
                </div>
                <div className="property-card__footer">
                    <div className="property-card__agent">
                        <img
                            src={property.agent.avatar}
                            alt="Agent"
                            className="property-card__agent-avatar"
                        />
                        <span>{property.agent.name}</span>
                    </div>
                    <span className="property-card__date">{property.date}</span>
                </div>
            </div>
        </article>
    );
}