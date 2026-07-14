import { useState, type JSX } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useUpdateLogger } from "./useUpdateLogger";
import { useAlert } from "./useAlert";

/* 
 ==============================================================================================================================================
 Custom React Hooks
 ==============================================================================================================================================
 
 Custom hooks are a powerful feature in React that allow you to encapsulate and reuse stateful logic across different components. 
 They enable you to create your own hooks that can manage state, side effects, and other React features, making your 
 code more modular and maintainable.   

 With custom hooks, you can encapsulate and reuse stateful logic across different components, making your code more modular and maintainable.
*/
export const CustomHooks: React.FC = (): JSX.Element => {
    /* Below are some custom react hooks: useLocalStorage and useUpdateLogger. They allow users to input their name, which is stored in 
       localStorage and logged to the console whenever it changes.*/

    /* useLocalStorage is a custom hook that synchronizes a stateful value with localStorage. */
    const [name, setName] = useLocalStorage('name', '') as [string, (value: string) => void];

    /* useUpdateLogger is a custom hook that logs a message to the console whenever the provided value changes. */
    useUpdateLogger(name);


    const [message, setMessage] = useState<string>('');

    /* useAlert is a custom hook that displays an alert message whenever the provided message changes. */
    useAlert(message);

    return (
        <div>
            <h1>useLocalStorage, useUpdateLogger & useAlert (Custom Hooks)</h1>
            <div>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <p>Your name is: {name}</p>
            </div>
            <div>
                <button onClick={() => setName('')}>Clear Name</button>
                <hr />
                <p>You can view the value in localStorage by navigating to the "Application" tab in your browser's developer tools.
                    Also you can try refreshing the page to see that the name persists in localStorage.</p>
                <hr />
                <p>Open the "Console" tab in your browser's developer tools to see the log messages from the useUpdateLogger hook.</p>
            </div>
            <hr />
            <div>
                <h1>useAlert</h1>
                Type a message to trigger an alert: <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
        </div>
    );
}
