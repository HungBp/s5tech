import { useEffect, useState } from "react";
import axiosInstance from '../libs/AxiosInstance';

export function useFetchCurrency() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axiosInstance.get('prices.json')
            .then((response) => {
                setData(response.data);
            })
            .catch(() => {
                setData([]);
            });

        return () => setData([]);
    }, []);
    
  return data;
}