import { useEffect } from "react";

/**
 * useUpdateLogger is a custom React hook that logs a message to the console whenever the provided value changes.
 * It uses the useEffect hook to monitor changes to the value and logs a message indicating that the value has been updated.
 * 
 * @param value - The value to be monitored for changes.
 * @returns void - This hook does not return any value; it only performs a side effect (logging to the console).
 */
export const useUpdateLogger = (value: string): void => {
    useEffect(() => (console.log('Value updated:', value)), [value]);
}
