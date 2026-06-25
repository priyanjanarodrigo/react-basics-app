import { useState, type JSX, type SetStateAction } from "react";
import { EMPTY_STRING } from '../../../util/constants';

import "./UseStateStyles.scss"

export const UseState: React.FC = (): JSX.Element => {
    /* 
        useState React Hook
        ---------------------------------------------------------------------------------------------------------------------------------
        useState is a React hook that allows you to add state management to functional components. 
        It returns an array with two elements: the current state value and a function to update that state. 
       
        All the state variables defined using useState are independent of each other. This means that updating one state variable 
        does not affect the others. 
        
        State variables defined using useState are preserved across re-renders of the component. This means that when a component re-renders,
        the state variables retain their values from the previous render, rather than being reset to their initial values.       

        State variables should be initialized within the component function, and not outside of it. This is because the state variables 
        are tied to the lifecycle of the component, and initializing them outside of the component function can lead to unexpected behavior.

        State variables cannot be initialized within loops, conditions, or nested functions. This is because the order of execution of
        these constructs can vary between renders, which can lead to inconsistent state initialization. Instead, state variables should be 
        initialized at the top level of the component function, outside of any loops or conditions.
    */

    // Using useState to manage a simple count state ------------------------------------------------------------------------------------
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        /* When updating the state, it is important to use the previous state value to calculate the new state value. This ensures 
        that the state is updated correctly, even if multiple updates are queued. */
        setCount(prevCount => prevCount + 1);
    }

    const handleDecrement = () => {
        /* When updating the state, it is important to use the previous state value to calculate the new state value. This ensures 
        that the state is updated correctly, even if multiple updates are queued. */
        setCount(prevCount => prevCount - 1);
    }

    // Setting an object as state using useState ----------------------------------------------------------------------------------------
    const [user, setUser] = useState({ name: 'John', age: 30, marks: 85 });

    const incrementUserMarks = () => {
        /* When updating some or all properties of an object in state, it is important to spread the existing properties 
           of the object and then update the specific property you want to change. This ensures that the other existing 
           properties remain unchanged. */
        setUser({ ...user, marks: user.marks + 1 });
    }

    // Using an arrow function to set the initial state value of a state variable -------------------------------------------------------

    /* Using an arrow function to set the initial state value of a state variable is a good practice when the initial state value is
       derived from some computation or when it is expensive to compute. This way, the initial state value is only computed once, 
       when the component is first rendered, and not on every re-render. */
    const [initialGreeting, setInitialGreeting] = useState(() => {
        console.log("Initial greeting arrow function is executed only once when the component is first rendered");
        return "Hello from arrow function";
    });

    // Using a traditional function to set the initial state value of a state variable --------------------------------------------------
    function makeGreeting() {
        console.log("makeGreeting() function is executed every time the component re-renders");
        return "Welcome from traditional function";
    }

    /* Using a traditional function to set the initial state value of a state variable will cause the function to be executed 
       on every re-render, which can lead to performance issues if the function is expensive to compute. This is not a good practice 
       If you observer the console logs, you will see that the makeGreeting function is executed on every re-render, while the 
       initialGreeting  function is only executed once. */
    const [repeatedGreetingOnEveryRender, setRepeatedGreetingOnEveryRender] = useState(makeGreeting());

    // More examples of using useState to manage different types of state variables -------------------------------------------------------
    const [text, setText] = useState(EMPTY_STRING);

    const handleTextChange = (event: { target: { value: SetStateAction<string>; }; }) => {
        setText(event?.target?.value || EMPTY_STRING);
    };

    const [isVisible, setIsVisible] = useState(true);

    const handleToggle = () => {
        setIsVisible(!isVisible);
    }

    return (
        <div>
            <h1>useState</h1>

            <hr />
            <div id="user-card">
                <h2>Setting an object as state using useState</h2>
                <p>Name: {user?.name}</p>
                <p>Age: {user?.age}</p>
                <p>Marks: {user?.marks}</p>
                <button onClick={incrementUserMarks}>Increase Marks</button>
            </div>

            <hr />
            <div id="count-card">
                <h2>Increment or decrement the count</h2>
                <button onClick={handleDecrement}>-</button>
                <span id="count-span">{count}</span>
                <button onClick={handleIncrement}>+</button>
            </div>

            <hr />
            <div id="text-card">
                <h2>Text input example</h2>
                <input type="text" placeholder="Insert some text" onChange={handleTextChange} />
                <h1>{text}</h1>
            </div>

            <hr />
            <div id="toggle-card">
                <h2>Toggle visibility</h2>
                <button onClick={handleToggle}>{isVisible ? 'Hide' : 'Show'} Message</button>
                {isVisible && <p>This message is visible. Click the button to toggle visibility.</p>}
            </div>
        </div>
    );
}
