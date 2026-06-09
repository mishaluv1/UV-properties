import { useEffect, useRef } from 'react';

export function useScrollSpy(sectionIds, offset = 120) {
    const activeId = useRef('');

    useEffect(() => {
        const handleScroll = () => {
            let current = '';
            const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - offset;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            if (current !== activeId.current) {
                activeId.current = current;
                document.querySelectorAll('.nav__link').forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [sectionIds, offset]);

    return activeId;
}