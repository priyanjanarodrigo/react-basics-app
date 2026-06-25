import { useState, useEffect } from "react";

/**
 * getSavedValue is a helper function that retrieves a value from localStorage based on the provided key.
 * If the value exists, it is parsed from JSON and returned. If not, it checks if the initialValue is a 
 * function and calls it to get the value; otherwise, it returns the initialValue as is.   
 * 
 * @param key - The key used to retrieve the value from localStorage.
 * @param initialValue - The initial value to use if the key does not exist in localStorage. It can be 
 *                       a string or a function that returns a string.
 * @returns The value retrieved from localStorage or the initialValue if the key does not exist.
 */
const getSavedValue = (key: string, initialValue: string | (() => string)): string => {
    /* Retrieve the saved value from localStorage using the provided key. localStorage object is a built-in web API 
       that allows you to store key-value pairs in the browser. */
    const savedValue = localStorage.getItem(key);

    if (savedValue)
        return JSON.parse(savedValue); /* If the value exists in localStorage, return it as a string. */

    /* If the initialValue is a function, call it to get the value; otherwise, return the initialValue as is. */
    return (initialValue instanceof Function) ? initialValue() : initialValue;
}

/**
 * useLocalStorage is a custom React hook that manages a stateful value synchronized with localStorage.
 * It initializes the state with a value retrieved from localStorage (if available) or the provided initialValue.
 * The hook returns the current value and a function to update it, which also updates the value in localStorage.
 * 
 * @param key - The key used to store the value in localStorage.
 * @param initialValue - The initial value to use if the key does not exist in localStorage.
 * @returns An array containing the current value and a function to update it.
 */
export const useLocalStorage = (key: string, initialValue: string) => {
    const [value, setValue] = useState<string>(() => getSavedValue(key, initialValue));

    useEffect(() => {
        /* Update the value in localStorage whenever the state changes. JSON.stringify is used to convert the value to a 
           string since localStorage only supports string values.  */
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}
