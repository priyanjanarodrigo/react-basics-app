import { useCallback, useState, type JSX } from 'react'
import { List } from './List';

/*
 ===================================================================================================================================================
  useCallback React Hook
 ===================================================================================================================================================

 useCallback is a React hook that allows you to memoize a function, preventing it from being recreated on every render.
 
 This is particularly useful when passing functions as props to child components, as it can help prevent unnecessary re-renders of 
 those child components.

 The useCallback hook takes two arguments as follows:

    1) Callback function: 
        The function that you want to memoize. This function will only be recreated if the dependencies change.

    2) Dependency array: 
        An array of values that the callback function depends on. If any of these values change, the callback function will be recreated.

 The useCallback hook returns a memoized version of the callback function that only changes if one of the dependencies has changed.
*/
export const UseCallback: React.FC = (): JSX.Element => {

    const [number, setNumber] = useState(0);
    const [isDarkMode, setIsDarkMode] = useState(false);

    /* 
     Assume the following function is computationally expensive (API call or other) and we want to avoid re-creating it on every render. 
     We use useCallback to memoize it, so it will only be recreated if the 'number' state changes. 
    
        const getItems = () => {
            return [number, number + 1, number + 2];
        }

     The problem is that without useCallback, the getItems function would be recreated on every render, causing the List component to re-render 
     unnecessarily even if the 'number' state hasn't changed (ex: when toggling the theme also it would re-render). 
     
     This can lead to performance issues, especially if the List component is complex or if there are many child components.

     What useCallback does is it returns a memoized version of the getItems function that only changes if the 'number' state changes.
     That means that if the 'number' state hasn't changed, the List component will not re-render, even if the parent component re-renders 
     due to other state changes (like toggling the theme). This can help improve performance by preventing unnecessary re-renders of child components.

     In summary, useCallback is a React hook that allows you to memoize a function, preventing it from being recreated on every render. 
     This can help improve performance by preventing unnecessary re-renders of child components.

     useCallback also has the same signature as useMemo. But the main difference between useCallback and useMemo is that useCallback returns a 
     memoized function, while useMemo returns a memoized value.
     
     In other words, useCallback takes a function and returns a memoized function, while useMemo takes a function and returns a memoized value.

     With useCallback, we can pass parameters to the memoized function, while with useMemo, we cannot pass parameters to the memoized value.
    */
    const getItems = useCallback((incrementer?: number) => {
        return [number, number + (incrementer ?? 0), number + (incrementer ?? 0)];
    }, [number]);

    const themeStyles = {
        backgroundColor: isDarkMode ? 'black' : 'white',
        color: isDarkMode ? 'white' : 'black',
        padding: '2rem',
        marginTop: '2rem'
    }

    return (
        <div>
            <h1>useCallback</h1>
            <hr />
            <div style={themeStyles}>
                <input type="number" value={number} onChange={(e) => setNumber(parseInt(e.target.value))} />
                <button onClick={() => setIsDarkMode(prevMode => !prevMode)}>Toggle Theme</button>
                <List getItems={getItems} />
            </div>
        </div>
    )
}
