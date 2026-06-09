import { agents } from '../data/data';

export default function Agents() {
    return (
        <section className="agents section" id="agents">
            <div className="container">
                <div className="section__header" data-aos="fade-up" data-aos-duration="800">
                    <span className="section__badge">Our Team</span>
                    <h2 className="section__title">
                        Meet Your <span className="section__title-accent">Trusted Advisors</span>
                    </h2>
                    <p className="section__desc">
                        Industry-leading professionals dedicated to turning your real estate dreams into reality.
                    </p>
                </div>

                <div className="agents__grid">
                    {agents.map((agent, i) => (
                        <div
                            className="agent-card"
                            key={agent.id}
                            data-aos="fade-up"
                            data-aos-duration="800"
                            data-aos-delay={i * 100 > 300 ? 0 : i * 100}
                        >
                            <div className="agent-card__img-wrapper">
                                <img
                                    src={agent.avatar}
                                    alt={agent.name}
                                    className="agent-card__img"
                                    loading="lazy"
                                />
                                <div className="agent-card__socials">
                                    <a href="#" aria-label="LinkedIn"><i className="ri-linkedin-fill"></i></a>
                                    <a href="#" aria-label="Twitter"><i className="ri-twitter-x-fill"></i></a>
                                    <a href="#" aria-label="Instagram"><i className="ri-instagram-fill"></i></a>
                                </div>
                            </div>
                            <div className="agent-card__body">
                                <h3 className="agent-card__name">{agent.name}</h3>
                                <span className="agent-card__role">{agent.role}</span>
                                <div className="agent-card__stats">
                                    <span><strong>{agent.sales}</strong> Sales</span>
                                    <span><i className="ri-star-fill"></i> {agent.rating}</span>
                                </div>
                                <a href="#" className="agent-card__contact">
                                    <i className="ri-message-2-line"></i> Contact
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}