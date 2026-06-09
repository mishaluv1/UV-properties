import { useState, useCallback } from 'react';

export function useToast() {
    const [toast, setToast] = useState({ visible: false, message: '' });
    let timer;

    const showToast = useCallback((message) => {
        clearTimeout(timer);
        setToast({ visible: true, message });
        timer = setTimeout(() => {
            setToast((prev) => ({ ...prev, visible: false }));
        }, 2500);
    }, []);

    return { toast, showToast };
}