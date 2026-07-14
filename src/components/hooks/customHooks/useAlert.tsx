import { useEffect } from 'react';

/**
 * useAlert is a custom React hook that displays an alert message whenever the provided message changes.
 * It uses the useEffect hook to monitor changes to the message and triggers an alert with the new message.
 * 
 * @param message The message to be displayed in the alert.
 */
export const useAlert = (message: string) => {
    useEffect(() => { if (message) alert(message); }, [message]);
}
