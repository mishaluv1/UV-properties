import { useRef, useEffect, useState } from 'react';
import { aboutStats } from '../data/data';
import { useCounter } from '../hooks/useCounter';

function StatItem({ target, suffix, label, icon }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.5 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    const count = useCounter(target, visible);

    return (
        <div className="stats__item" ref={ref} data-aos="zoom-in" data-aos-duration="800">
            <i className={`${icon} stats__icon`}></i>
            <span className="stats__number">{count.toLocaleString()}{suffix}</span>
            <span className="stats__label">{label}</span>
        </div>
    );
}

export default function Stats() {
    return (
        <section className="stats section">
            <div className="container">
                <div className="stats__grid">
                    {aboutStats.map((stat, i) => (
                        <StatItem key={i} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}