import { useEffectEvent, useEffect, type JSX } from "react";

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

 ----------------------------------------------------------------------------------------------------------------------------------------------
 The problem it solves
 ----------------------------------------------------------------------------------------------------------------------------------------------

 > Effects have a strict rule: 
    every reactive value (prop, state, or anything derived from them) that you read inside the Effect must be in the dependency array. 
    
 That's great for correctness, but it creates an annoying conflict: sometimes you want an Effect to re-run only when some values change, 
 while still reading the latest version of other values — without those other values re-triggering the Effect.

 Before this hook, people worked around it by disabling the ESLint rule or stuffing values into refs manually. Both are bug-prone. 
 The stale-closure problem — effects capturing outdated props or state — is exactly what this hook eliminates, and it does so without triggering 
 unwanted re-renders or manually syncing refs. 

 ----------------------------------------------------------------------------------------------------------------------------------------------
 The mental model
 ----------------------------------------------------------------------------------------------------------------------------------------------

 Split your Effect logic into two categories:

    1) Reactive code: 
        Stays in the Effect body, re-runs when its dependencies change.

    2) Non-reactive "event" code : 
        Logic that's conceptually a response to something happening, not a cause of resyncing. This goes inside useEffectEvent.

 An Effect Event always sees the latest props/state when called, but it is never part of the dependency array — in fact, 
 the linter will complain if you try to add it.

 ----------------------------------------------------------------------------------------------------------------------------------------------
 Example Chat Room Implementation (Below): 
 ----------------------------------------------------------------------------------------------------------------------------------------------
 A chat room that logs the current theme, but only reconnects on roomId change (Go through the code to see how useEffectEvent is 
 used to achieve this)

 1. What happens when theme changes? 
  ------------------------------------
    Nothing reconnects. React re-renders, onConnected is recreated internally with the fresh theme closed over, but the Effect itself doesn't 
    re-run — because theme was never in its dependency array.

 2. What happens when roomId changes? 
 ------------------------------------
    The Effect tears down the old connection and creates a new one, as expected.

 3. The rules you must follow
 ------------------------------------
 
 - Only call Effect Events from inside Effects (or other Effect Events) in the same component. Calling one from an event handler 
   or during render throws an error.

 - Never pass an Effect Event to a child component or another hook — it has no stable identity and isn't meant to leave its component.

 - Never put it in the dependency array. the linter enforces this because the function identity is intentionally not stable — including it would 
   cause your Effect to re-run on every render. 
 
 - Don't use it to silence the dependency linter. The Hook is not a replacement for properly declaring effect dependencies — using it to 
   suppress or avoid managing dependencies correctly can lead to unintended bugs. Only extract logic that's genuinely event-like 
   (a response to something), not logic the Effect fundamentally depends on to do its job.

Quick Comparison Table:
  ___________________________________________________________________________________________________________
                              |          useCallback	            |       useEffectEvent                  |
  -----------------------------------------------------------------------------------------------------------                           
  Purpose	                  |     Stable identity across renders  |   Always-fresh values, no reactivity  |
  Can pass to children?	      |     Yes	                            |   No — never                          |
  Can call in event handlers? |	    Yes	                            |   No — Effects only                   |
  Goes in dep array?	      |     Yes (often)	                    |   Never                               |
  -----------------------------------------------------------------------------------------------------------


 A good rule of thumb: an Effect Event gives you fresh values inside Effects and can't leave the component, whereas useCallback is about 
 giving something a stable reference you hand off elsewhere. They solve opposite problems, not the same one.

 A good rule of thumb: an Effect Event gives you fresh values inside Effects and can't leave the component, whereas useCallback is about giving 
 something a stable reference you hand off elsewhere. They solve opposite problems, not the same one.
*/

/**
 * ChatRoomProps interface defines the props for the ChatRoom component.
 * @property {string} roomId - The ID of the chat room.
 * @property {'light' | 'dark'} theme - The theme of the chat room, either 'light' or 'dark'.
 */
interface ChatRoomProps {
    roomId: string;
    theme: 'light' | 'dark';
}

/**
 * ChatRoom is a React functional component that represents a chat room. It uses the useEffectEvent hook to create a stable event 
 * handler for the 'connected' event.
 * 
 * The component establishes a connection to the chat room and listens for the 'connected' event. When the event is triggered, 
 * it calls the onConnected event handler, which shows a notification with the current theme.
 * 
 * @param {ChatRoomProps} param0 - The props for the ChatRoom component, including roomId and theme.
 * @returns {JSX.Element} The rendered ChatRoom component.
 */
export const ChatRoom: React.FC<ChatRoomProps> = ({ roomId, theme }): JSX.Element => {
    /*
        The useEffectEvent hook is used to create a stable event handler for the 'connected' event. 
        
        This ensures that the event handler always has access to the latest theme value without causing unnecessary re-renders. 
        The onConnected function is called when the 'connected' event is triggered, and it shows a notification with the current theme. 
        
         This is an "Effect Event": non-reactive logic that always reads the latest `theme`, without theme being a dependency.
     */
    const onConnected = useEffectEvent(() => {
        showNotification(`Connected to "${roomId}"`, theme);
    });

    /*
        The useEffect hook is used to establish a connection to the chat room and listen for the 'connected' event.

        When the component is mounted, it creates a connection and sets up the event listener. When the component is unmounted, 
        it disconnects from the chat room.
     */
    useEffect(() => {
        const connection = createConnection(roomId);

        connection.on('connected', () => {
            onConnected(); // safe to call from inside the Effect
        });

        connection.connect();

        return () => connection.disconnect();

        // Only roomId is reactive — the linter is happy, and it's correct: theme changing shouldn't reconnect the socket.
    }, [roomId]);

    return <h1>Welcome to {roomId}!</h1>;
}

/**
 * showNotification is a utility function that logs a notification message to the console with the specified theme.
 * 
 * @param message - The notification message to be logged.
 * @param theme - The theme of the notification, either 'light' or 'dark'.
 */
const showNotification = (message: string, theme: 'light' | 'dark'): void => {
    console.log(`[${theme} theme] ${message}`);
}

/**
 * createConnection is a utility function that simulates creating a connection to a chat room. It provides methods to listen for events, connect, and disconnect from the chat room.
 * 
 * @param roomId - The ID of the chat room to connect to.
 * @returns An object with methods to listen for events, connect, and disconnect from the chat room.
 */
const createConnection = (roomId: string) => {
    // stub for illustration
    const listeners: Record<string, () => void> = {};
    return {
        on: (event: string, cb: () => void) => { listeners[event] = cb; },
        connect: () => setTimeout(() => listeners.connected?.(), 500),
        disconnect: () => console.log(`Disconnected from ${roomId}`),
    };
}
