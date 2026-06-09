import { useEffect, useState } from 'react';

export default function Preloader() {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        document.body.classList.add('no-scroll');
        const timer = setTimeout(() => {
            setHidden(true);
            document.body.classList.remove('no-scroll');
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (hidden) return null;

    return (
        <div className="preloader">
            <div className="preloader__logo">
                <svg viewBox="0 0 100 100" className="preloader__svg">
                    <circle cx="50" cy="50" r="40" className="preloader__circle-bg" />
                    <circle cx="50" cy="50" r="40" className="preloader__circle" />
                </svg>
                <span className="preloader__text">UV Properties</span>
            </div>
        </div>
    );
}