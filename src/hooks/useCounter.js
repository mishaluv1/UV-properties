import { useEffect, useRef, useState } from 'react';

export function useCounter(target, trigger) {
    const [count, setCount] = useState(0);
    const started = useRef(false);

    useEffect(() => {
        if (!trigger || started.current) return;
        started.current = true;

        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                setCount(target);
            }
        }

        requestAnimationFrame(update);
    }, [trigger, target]);

    return count;
}