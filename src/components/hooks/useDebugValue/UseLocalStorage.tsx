import { useDebugValue, useEffect, useState } from "react";

/**
 * A helper function that retrieves a saved value from local storage based on the provided key. If a value is found, 
 * it is parsed from JSON and returned. If no value is found, the initial value is returned. If the initial value is 
 * a function, it is called to get the value.   
 *     
 * @param key The key to use for retrieving the value from local storage.
 * @param initialValue The initial value to use if there is no value in local storage for the given key. If this 
 *                     is a function, it will be called to get the value. 
 * @returns An array containing the current value and a function to update it.
 */
const getSavedValue = (key: string, initialValue: string | (() => string)): string => {
    const savedValue = localStorage.getItem(key);

    return (savedValue) ? JSON.parse(savedValue)
        : initialValue instanceof Function ? initialValue() : initialValue;
}

/**
 * A custom React hook that allows you to store and retrieve values from the browser's local storage. It takes a key and an 
 * initial value as arguments, and returns the current value and a function to update it. The hook uses the useState hook to 
 * manage the state of the value, and the useEffect hook to update the local storage whenever the value changes.         
 * 
 * @param key The key to use for storing the value in local storage.
 * @param initialValue The initial value to use if there is no value in local storage for the given key.
 * @returns An array containing the current value and a function to update it.
 */
export const useLocalStorage = (key: string, initialValue: string) => {
    const [value, setValue] = useState(() => getSavedValue(key, initialValue));

    /*
     Here, we are using the useDebugValue hook to display the key and value in the React DevTools for our custom hook. 
     
     This can be useful for debugging and understanding the state of our application, particularly when dealing with 
     complex state or expensive computations. The useDebugValue hook takes a single argument, which is the value 
     that we want to display in the DevTools. 
     
     In this case, we are displaying both the key and value of our local storage item.
    */
    useDebugValue('using useDebugValue in useLocalStorage custom hook');
    useDebugValue(key);
    useDebugValue(value);

    /* We can define complex debug values here as well just like we have done below */
    useDebugValue(`Key: ${key}, Value: ${value}`);
    useDebugValue({ key, value });

    /* 
     Even when we run the application in production mode, the useDebugValue hook will affect the behavior of our application if we pass arguments like 
     we have done above.

     The solution to this is to pass a function as the second argument to useDebugValue, which will only be called, if the application is running
     in development mode, and the developer tools are open, then the function will be called and the value will be computed and displayed in the DevTools.

     This means that the value will only be computed when the application is running in development mode, and will not affect the performance of 
     the application in production mode.

     In case if we have some expensive computations to perform, we can pass a function as the second argument to useDebugValue, which will only be called 
     in development mode. 

     When in developer mode, even when we focus the component, the expensive computation will be performed and therefore, the performance of 
     the application will be affected.
    */
    useDebugValue(value, v => getValueSlowly(v));

    useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value]);

    return [value, setValue];
}


/**
 * A helper function that simulates a slow computation by iterating a large number of times before returning the provided value.
 * This function can be used to demonstrate the use of the useDebugValue hook in a custom hook, as it allows you to see how the 
 * state of your application changes over time and identify any issues that may arise.     
 * 
 * @param value The value to return after the slow computation is complete.
 * @returns The provided value after the slow computation is complete.
 */
const getValueSlowly = (value: string): string => {
    for (let i = 0; i < 8000000000; i++) {
        // Simulating a slow computation by iterating a large number of times
    }
    return value;
}
