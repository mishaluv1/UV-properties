import { blogPosts } from '../data/data';

export default function Blog() {
    return (
        <section className="blog section" id="blog">
            <div className="container">
                <div className="section__header" data-aos="fade-up" data-aos-duration="800">
                    <span className="section__badge">Our Blog</span>
                    <h2 className="section__title">
                        Latest <span className="section__title-accent">Insights</span>
                    </h2>
                    <p className="section__desc">
                        Stay ahead with expert real estate tips, market trends, and home styling guides.
                    </p>
                </div>

                <div className="blog__grid">
                    {blogPosts.map((post, i) => (
                        <article
                            key={post.id}
                            className="blog-card"
                            data-aos="fade-up"
                            data-aos-duration="800"
                            data-aos-delay={i * 100}
                        >
                            <div className="blog-card__img-wrapper">
                                <img
                                    src={post.img}
                                    alt={post.title}
                                    className="blog-card__img"
                                    loading="lazy"
                                />
                                <span className="blog-card__tag">{post.tag}</span>
                            </div>
                            <div className="blog-card__body">
                                <span className="blog-card__date">{post.date}</span>
                                <h3 className="blog-card__title">{post.title}</h3>
                                <p className="blog-card__excerpt">{post.excerpt}</p>
                                <a href="#" className="blog-card__link">
                                    Read More <i className="ri-arrow-right-line"></i>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}