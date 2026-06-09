import { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const dotRef = useRef(null);
    const outlineRef = useRef(null);
    const mouseRef = useRef({ x: -100, y: -100 });
    const outlinePosRef = useRef({ x: -100, y: -100 });

    useEffect(() => {
        const dot = dotRef.current;
        const outline = outlineRef.current;
        if (!dot || !outline) return;

        let rafId;

        const onMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
            dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        };

        const animate = () => {
            const { x: mx, y: my } = mouseRef.current;
            outlinePosRef.current.x += (mx - outlinePosRef.current.x) * 0.15;
            outlinePosRef.current.y += (my - outlinePosRef.current.y) * 0.15;
            outline.style.transform = `translate(${outlinePosRef.current.x - 20}px, ${outlinePosRef.current.y - 20}px)`;
            rafId = requestAnimationFrame(animate);
        };

        const onEnter = (e) => {
            const el = e.target.closest('a, button, input, select, .property-card, .agent-card, .blog-card, .filter-chip, .hero-search__tab');
            if (el) outline.classList.add('hover');
        };

        const onLeave = (e) => {
            const el = e.target.closest('a, button, input, select, .property-card, .agent-card, .blog-card, .filter-chip, .hero-search__tab');
            if (el) outline.classList.remove('hover');
        };

        const onMouseLeave = () => {
            dot.style.opacity = '0';
            outline.style.opacity = '0';
        };
        const onMouseEnter = () => {
            dot.style.opacity = '1';
            outline.style.opacity = '1';
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseover', onEnter);
        document.addEventListener('mouseout', onLeave);
        document.addEventListener('mouseleave', onMouseLeave);
        document.addEventListener('mouseenter', onMouseEnter);
        rafId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafId);
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onEnter);
            document.removeEventListener('mouseout', onLeave);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('mouseenter', onMouseEnter);
        };
    }, []);

    return (
        <>
            <div className="cursor-dot" ref={dotRef} />
            <div className="cursor-outline" ref={outlineRef} />
        </>
    );
}