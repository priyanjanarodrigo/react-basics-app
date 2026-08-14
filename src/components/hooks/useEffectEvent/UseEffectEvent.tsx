import { type JSX } from "react";
import { ChatRoom } from "./ChatRoom";

/*
 ==============================================================================================================================================
 useEffectEvent React Hook
 ==============================================================================================================================================

 The useEffectEvent hook is a React hook that allows you to create event handlers that are stable across renders. It is useful for creating 
 event handlers that do not change on every render, which can help improve performance and prevent unnecessary re-renders.

 The useEffectEvent hook takes a function as an argument, which is the event handler that you want to create. It returns a stable version of 
 the event handler that can be used in your component.

 The useEffectEvent hook is useful for creating event handlers that are stable across renders, which can help improve performance and prevent
 unnecessary re-renders. It is particularly useful when you have a component that re-renders frequently, such as a list or a form.

 The useEffectEvent hook is similar to the useCallback hook, but it is specifically designed for creating event handlers. It ensures that 
 the event handler remains stable across renders, even if the component re-renders due to state or prop changes.
*/

/**
 * UseEffectEvent is a React functional component that demonstrates the use of the useEffectEvent hook. It renders a ChatRoom component with a 
 * specified roomId and theme.
 * 
 * The useEffectEvent hook is used within the ChatRoom component to create a stable event handler for the 'connected' event, ensuring that 
 * the handler always has access to the latest theme value without causing unnecessary re-renders.  
 * 
 * @returns {JSX.Element} The rendered UseEffectEvent component.
 */
export const UseEffectEvent: React.FC = (): JSX.Element => {
    return (
        <div>
            <h1>useEffectEvent React Hook</h1>
            <hr />
            <ChatRoom roomId="chat-room-1" theme="dark" />
        </div>
    );
}
