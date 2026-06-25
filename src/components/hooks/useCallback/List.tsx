import { useEffect, useState, type JSX } from 'react'

/**
 * List component that takes a getItems function as a prop and displays the items returned by that function.
 * The getItems function is expected to return an array of numbers.
 */
interface ListProps {
    getItems: (incrementor?: number) => number[];
}

/**
 * List component that takes a getItems function as a prop and displays the items returned by that function.
 * The getItems function is expected to return an array of numbers.
 * @param getItems - A function that returns an array of numbers. This function is expected to be memoized 
 *                   using useCallback to prevent unnecessary re-renders.
 * @returns JSX.Element - A React component that displays a list of items returned by the getItems function.
 */
export const List: React.FC<ListProps> = ({ getItems }): JSX.Element => {
    const [items, setItems] = useState<number[]>([]);

    /*
      The useEffect hook is used to update the items state whenever the getItems function changes. 
      This is important because if the getItems function is not memoized using useCallback, it will be recreated on every render, 
      causing the List component to re-render unnecessarily.

      By using useCallback to memoize the getItems function, we ensure that it only changes when its dependencies change (in this case, the 'number' state).
      This means that the List component will only re-render when the getItems function changes, which will only happen when the 'number' state changes.
    */
    useEffect(() => {
        setItems(getItems(5));
        console.log('Updating items...');
    }, [getItems]);

    return (<>{items.map((item, index) => <div key={index}>{item}</div>)}</>);
}