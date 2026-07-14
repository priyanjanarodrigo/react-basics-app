import { type JSX, useMemo, useDeferredValue, useEffect } from 'react';

/**
 * ListProps is an interface that defines the shape of the props object for the List component.
 * It contains a single property, input, which is a string representing the value to be displayed in the list.
 */
interface ListProps {
    input: string;
}

/**
 * List is a React functional component that renders a list of 100,000 div elements, each displaying the 
 * value of the input prop. It uses the useDeferredValue hook to defer the rendering of the list until after a certain
 * amount of time has passed, improving performance.
 * 
 * The useMemo hook is used to memoize the list, preventing unnecessary re-renders when the input prop changes. 
 * 
 * @param ListProps The props object containing the input string.
 * @returns A JSX element representing the list of divs.
 */
export const List: React.FC<ListProps> = ({ input }): JSX.Element => {

    /**
     * deferredInput is the value of the input prop deferred using the useDeferredValue hook.
     * This allows the rendering of the list to be deferred, improving performance for large lists.
     * 
     * Which means that the component will not re-render immediately when the input value changes, but will wait until 
     * after a certain amount of time has passed.
     * 
     * This is particularly useful when dealing with expensive computations or rendering large lists of data, as it allows you 
     * to prioritize urgent updates and avoid blocking the main thread.  
     * 
     * By specifying input as a dependency, it is ensured that input value is low priority and will not block the rendering of 
     * the list, allowing the UI to remain responsive during updates. We inform that this update is not urgent and can be 
     * deferred/ delayed, allowing the UI to remain responsive during updates.   
     * 
     * In summary, the useDeferredValue hook is used to defer the rendering of the list until after a certain amount of time 
     * has passed, improving performance and responsiveness in web applications. 
     * 
     * useDeferredValue is smart enough to wait for the input value change to settle before updating the deferredInput value, 
     * which means that if the input value changes multiple times in quick succession, the deferredInput value will only be 
     * updated once, after the input value has settled. This helps to prevent unnecessary re-renders and improve performance.  
     * 
     * References:
     * - https://www.youtube.com/watch?v=jCGMedd6IWA&list=PLZlA0Gpn_vH8EtggFGERCwMY5u5hOjf-h&index=11
     */
    const deferredInput = useDeferredValue(input);

    const LIST_SIZE = 100_000;

    /* Use the useMemo hook to memoize the list of divs, preventing unnecessary re-renders when the input prop changes.
       The useMemo hook takes a function that returns the list of divs and an array of dependencies (in this case, [deferredInput]).
       When the deferredInput value changes, the function will be re-executed to generate a new list of divs. If the deferredInput value 
       does not change, the memoized list will be returned, preventing unnecessary re-renders and improving performance. */
    const list = useMemo(() => {
        const l = [];
        for (let i = 0; i < LIST_SIZE; i++) {
            l.push(<div key={i}>{deferredInput}</div>);
        }

        return <div>{l}</div>;
    }, [deferredInput]);

    /* To observe changes in input and deferredInput and demonstrate the deferred rendering, we are using the useEffect hook to 
       log the values of input and deferredInput to the console whenever they change. */
    useEffect(() => {
        console.log('Input : ', input);
        console.log('Deferred Input : ', deferredInput);
    }, [input, deferredInput]);

    return list;
};