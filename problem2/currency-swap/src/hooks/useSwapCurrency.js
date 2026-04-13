import { useState } from "react";

export function useSwapCurrency({ amount, from, to }) {
    const [convertedAmount, setConvertedAmount] = useState(0);
    const [loading, setLoading] = useState(false);
    
    const swapCurrency = () => {
        if (!from || !to) return;
        if (from.currency === to.currency || amount === 0) {
            setConvertedAmount(amount / from.price * to.price);
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setConvertedAmount(amount / from.price * to.price);
        }, 1000);
    };
    
    return { convertedAmount, swapCurrency, loading };
}