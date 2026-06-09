export default function QuickViewModal({ property, onClose }) {
    if (!property) return null;

    return (
        <div className="modal active" id="quick-view-modal">
            <div className="modal__overlay" onClick={onClose}></div>
            <div className="modal__content">
                <button className="modal__close" id="modal-close" onClick={onClose} aria-label="Close modal">
                    <i className="ri-close-line"></i>
                </button>
                <img src={property.img} alt={property.title} className="modal__img" />
                <div className="modal__body">
                    <div className="modal__info">
                        <span className="modal__price">{property.price}</span>
                        <h2 className="modal__title">{property.title}</h2>
                        <p className="modal__location">
                            <i className="ri-map-pin-line"></i> {property.location}
                        </p>
                        <p className="modal__desc">{property.description}</p>
                        <div className="modal__features">
                            <span><i className="ri-hotel-bed-line"></i> {property.beds} Beds</span>
                            <span><i className="ri-drop-line"></i> {property.baths} Baths</span>
                            <span><i className="ri-aspect-ratio-line"></i> {property.sqft} sqft</span>
                        </div>
                        <div className="modal__actions">
                            <button className="btn btn--primary">
                                <i className="ri-phone-line"></i> Schedule a Visit
                            </button>
                            <button className="btn btn--outline">
                                <i className="ri-heart-line"></i> Save Property
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}