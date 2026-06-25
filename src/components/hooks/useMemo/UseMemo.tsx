import { useState, useMemo, type JSX, useEffect } from 'react';


/* This is a slow and expensive function that simulates a computationally expensive operation.
   It takes a number as an argument and returns the number multiplied by 2 after performing a long loop. */
const getSlowExpensiveFunctionResult = (value: number): number => {
    console.log('getSlowExpensiveFunctionResult executed');
    let total = 0;
    for (let i = 0; i < 1_000_000_000; i++) total += i;
    console.log(`getSlowExpensiveFunctionResult execution completed. total = ${total}`);

    return value * 2;
}

export const UseMemo: React.FC = (): JSX.Element => {

    /*
      useMemo React Hook
      ---------------------------------------------------------------------------------------------------------------------------------
      
      useMemo is a React hook that allows you to optimize the performance of your components by memoizing the result of a function.
      It takes two arguments: a function that returns a value, and an array of dependencies. 
      
      The function will only be re-evaluated if one of the dependencies has changed since the last render.

      The useMemo hook is useful when you have a computationally expensive function that you want to avoid re-evaluating on every render.
      By memoizing the result of the function, you can prevent unnecessary re-renders and improve the performance of your application.

      References:
        - Web Dev Simplified : https://www.youtube.com/watch?v=THL1OPn72vo&list=PLZlA0Gpn_vH8EtggFGERCwMY5u5hOjf-h&index=4
    */

    const [number, setNumber] = useState(0);
    const [isDarkMode, setIsDarkMode] = useState(false);

    /* We use useMemo to memoize the result of the expensive function. The function will only be re-evaluated when the 'number'
       state changes. If 'isDarkMode' changes, the expensive function will not be re-evaluated, and the previously computed result will 
       be used. Simply put, the expensive function will only be called when the 'number' state changes, and not when the 'isDarkMode' 
       state changes, thus optimizing the performance of the component. 
        
       That way, we don't have to calculate the expensive function result every time the component re-renders due to a change in 
       'isDarkMode', which is not related to the expensive computation. Our intention is to only re-compute the expensive function when
       the 'number' state changes, and not when the 'isDarkMode' state changes.*/
    const computedNumber = useMemo(() => getSlowExpensiveFunctionResult(number), [number]);

    /**
     * Referential Equality and useMemo:
     * 
     * In React, when you create an object or an array inside a component, it is recreated on every render. This means that even if the 
     * contents of the object or array are the same, they are considered different due to referential equality. 
     * 
     * When we use useMemo to memoize an object (like themeStyles), it will only be recreated when its dependencies change. In this case,
     * themeStyles will only be recreated when isDarkMode changes. If we didn't use useMemo, themeStyles would be recreated on every render,
     * causing unnecessary re-renders of any components that depend on it.
     */
    const themeStyles = useMemo(() => ({
        backgroundColor: isDarkMode ? 'black' : 'white',
        color: isDarkMode ? 'white' : 'black',
        border: '10px solid green',
        padding: '10px 0',
        margin: '10px 0'

    }), [isDarkMode]);

    /* We use useEffect to log a message whenever the themeStyles object is updated. This demonstrates that themeStyles is only updated when
       the isDarkMode state changes, and not when the number state changes. */
    useEffect(() => console.log('Theme styles updated'), [themeStyles]);

    return (
        <div>
            <h1>useMemo</h1>
            <hr />
            Input Number : <input type='number' value={number} onChange={e => (setNumber(parseInt(e.target.value)))} />
            <button onClick={() => setIsDarkMode(!isDarkMode)}>Switch Theme</button>

            {/* We apply the themeStyles to the div that contains the computed number. When the theme is switched, the component re-renders,
                but the expensive function is not re-evaluated because the 'number' state has not changed. The previously computed result 
                is used, thus optimizing the performance of the component. */}
            <div style={themeStyles}>
                <h3>Expensive Computed Number : {computedNumber}</h3>
            </div>
        </div>
    );
}
