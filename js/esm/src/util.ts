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

type Types = {
    string: string,
    number: number,
    boolean: boolean,
    "string[]": string[],
    "number[]": number[],
}

export function isOfType<K extends keyof Types>(value: unknown, type: K): value is Types[K] {
    if (value == undefined) {
        return false;
    }

    if (type.endsWith("[]")) {
        const elementType = type.replace("[]", "");
        return Array.isArray(value) && value.every(element => typeof element === elementType);
    }

    return typeof value === type;
}

export function castOrNull<K extends keyof Types>(value: unknown, type: K): Types[K] | null {
    return isOfType(value, type) ? value : null;
}