import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { testimonials } from '../data/data';

export default function Testimonials() {
    return (
        <section className="testimonials section" id="testimonials">
            <div className="container">
                <div className="section__header" data-aos="fade-up" data-aos-duration="800">
                    <span className="section__badge">Testimonials</span>
                    <h2 className="section__title">
                        What Our <span className="section__title-accent">Clients Say</span>
                    </h2>
                    <p className="section__desc">
                        Real stories from real families who found their dream homes with us.
                    </p>
                </div>

                <div data-aos="fade-up" data-aos-duration="800">
                    <Swiper
                        className="testimonial-swiper"
                        modules={[Autoplay, Pagination, Navigation]}
                        slidesPerView={1}
                        spaceBetween={30}
                        loop={true}
                        speed={600}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            el: '.swiper-pagination',
                            clickable: true,
                        }}
                        navigation={{
                            nextEl: '.swiper-button-next',
                            prevEl: '.swiper-button-prev',
                        }}
                    >
                        {testimonials.map((t) => (
                            <SwiperSlide key={t.id}>
                                <div className="testimonial-card">
                                    <div className="testimonial-card__stars">
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                    </div>
                                    <p className="testimonial-card__text">
                                        &ldquo;{t.text}&rdquo;
                                    </p>
                                    <div className="testimonial-card__author">
                                        <img src={t.avatar} alt={t.name} />
                                        <div>
                                            <strong>{t.name}</strong>
                                            <span>{t.role}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                        <div className="swiper-pagination"></div>
                        <div className="swiper-button-prev"></div>
                        <div className="swiper-button-next"></div>
                    </Swiper>
                </div>
            </div>
        </section>
    );
}