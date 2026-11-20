import {useEffect, useState} from "react";

export function useAsync<T, F>(fallback: F, callback: () => Promise<T>): T | F {
    const [value, setValue] = useState<T | F>(fallback);
    useEffect(() => {
        callback()
            .then(value => setValue(value))
            .catch(error => setValue(() => {
                throw error;
            }));
    });
    return value;
}