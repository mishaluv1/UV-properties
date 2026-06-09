import { partners } from '../data/data';

export default function Partners() {
    return (
        <section className="partners" data-aos="fade-up" data-aos-duration="800">
            <div className="container">
                <p className="partners__title">Trusted by Industry Leaders</p>
                <div className="partners__logos">
                    {partners.map((p, i) => (
                        <div className="partners__logo" key={i}>
                            <i className={p.icon}></i>
                            <span>{p.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}