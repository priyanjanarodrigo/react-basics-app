import { useState, type JSX } from 'react';
import { useLocalStorage } from './useLocalStorage';

/*
 ==============================================================================================================================================
 useDebugValue React Hook
 ==============================================================================================================================================
 
 The useDebugValue hook is a React hook that allows you to display a label in the React DevTools for custom hooks. This can be useful for 
 debugging and understanding the state of your application. 

 The useDebugValue hook takes a single argument, which is the value that you want to display in the DevTools. This value can be any type, 
 including strings, numbers, objects, or arrays. When you call useDebugValue with a value, React will display that value in the DevTools under 
 the "Hooks" section for your custom hook.

 The useDebugValue hook is particularly useful when you have a custom hook that manages complex state or performs expensive computations. 
 By displaying the value of the hook in the DevTools, you can quickly see how the state of your application changes over time and identify any
 issues that may arise.

 In summary, useDebugValue is a React hook that allows you to display a label in the React DevTools for custom hooks. This can be useful for
 debugging and understanding the state of your application, particularly when dealing with complex state or expensive computations.

 useDebugValue is only useful for custom hooks, and it does not affect the behavior of your application in any way. It is purely a debugging 
 tool that can help you understand the state of your application and identify any issues that may arise.

 There is no point in using it somewhere else, as it is only useful for custom hooks. If you are not using custom hooks, you can safely ignore
 this hook and focus on other aspects of your application. However, if you are using custom hooks, it can be a valuable tool for debugging and
 understanding the state of your application.
*/
export const UseDebugValue: React.FC = (): JSX.Element => {

    const [firstName, setFirstName] = useLocalStorage('firstName', 'Toby');
    const [lastName, setLastName] = useState<string>('Maguire');

    return (
        <div>
            <h1>useDebugValue React Hook</h1>
            <hr />
            <div>
                First Name: <input type="text" value={firstName} onChange={(e) => setFirstName(e?.target?.value)} />
            </div>
            <div>
                Last Name: <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </div>
        </div>
    );
};