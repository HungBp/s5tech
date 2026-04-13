import { useEffect } from "react";

export const useClickOutside = (ref, callback) => {
    const handleClick = event => {
        if (ref.current && !ref.current.contains(event.target)) callback();
    };
    
    useEffect(() => {
        document.addEventListener('click', event => handleClick(event));
        return () => document.removeEventListener('click', event => handleClick(event));
    }, []);
}