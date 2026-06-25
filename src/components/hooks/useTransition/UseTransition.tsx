import { useState, useTransition, type JSX } from "react";

/*
    ==============================================================================================================================================
    useTransition React Hook
    ==============================================================================================================================================
    
    useTransition is a React hook that allows you to manage the state of a component during a transition. It is used to indicate that a certain 
    state change is not urgent and can be deferred, allowing the UI to remain responsive during the transition.

    The useTransition hook returns an array with two elements: a boolean value indicating whether the transition is pending, and a function 
    that can be used to start the transition.

    The first element of the array, isPending, is a boolean value that indicates whether the transition is currently in progress. It can be 
    used to conditionally render a loading indicator or disable user interactions during the transition.

    The second element of the array, startTransition, is a function that can be called to start the transition. It takes a callback function as 
    an argument, which contains the state updates that should be deferred until the transition is complete.

    Performance Considerations: useTransition can help improve the performance of your application by allowing you to defer non-urgent state 
    updates, but it should be used judiciously to avoid unnecessary complexity in your code.

    Use Cases: useTransition is particularly useful in scenarios where you have a component that may take some time to render or update, such as
    when fetching data from an API or performing complex calculations. By deferring non-urgent state updates, you can keep the UI responsive and
    provide a better user experience.
    
    Example Usage: 
    
        In the example below, we use the useTransition hook to manage the state of a component that generates a large list of items based on user input. 

        The input state is updated immediately, while the expensive list generation is deferred until after the transition, allowing the UI to remain 
        responsive during the update. 
*/
export const UseTransition: React.FC = (): JSX.Element => {
    const [input, setInput] = useState<string>('');
    const [list, setList] = useState<string[]>([]);
    const LIST_SIZE = 20000;

    /* Here we are using the useTransition hook to manage the state of a component during a transition. The isPending variable indicates 
       whether the transition is currently in progress, and the startTransition function can be used to start the transition. */
    const [isPending, startTransition] = useTransition();

    /* Simulate a CPU-intensive operation by generating a large list of items based on the input value. Our intention is to make the UI 
       more time-consuming to update, demonstrating the use of useTransition. */
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event?.target?.value) {
            setList([]);
            setInput('');
            return;
        }

        /* Update the input state immediately to reflect the user's input, but defer the expensive list generation until after the transition. 
           (consider this a high-priority update) */
        setInput(event.target.value);

        /* The startTransition function is used to wrap the expensive operation of generating a large list of items based on the input value.
           This allows React to prioritize the input state update and keep the UI responsive while the list is being generated. 
           (consider this a low-priority update) */
        startTransition(() => {
            const preparedList = [];
            for (let i = 0; i < LIST_SIZE; i++) preparedList.push(event.target.value);
            setList(preparedList);
        });
    }

    return (
        <div>
            <h1>useTransition React Hook</h1>
            <hr />
            <div>
                <input type="text" value={input} onChange={handleChange} />
                <div style={{ maxHeight: '300px', maxWidth: '500px', overflow: 'scroll', border: '1px solid #ddd', margin: '0 auto' }}>
                    {/* Display a loading message while the transition is in progress depending on the isPending state obtained from 
                        useTransition React hook */}
                    {isPending
                        ? <h2>Loading...</h2>
                        : list.map((item, index) => (<div key={index}>{item}</div>))
                    }
                </div>
            </div>
        </div>
    )
}
















// const [show, setShow] = useState<boolean>(false);
// const [popupItems, setPopupItems] = useState<string[]>([]);
// const [isPending, startTransition] = useTransition();

// const buildExpensiveItems = (): string[] => {
//     const items: string[] = [];

//     for (let i = 0; i < 80000; i++) {
//         // Simulate CPU work before producing each row label.
//         let total = 0;
//         for (let j = 0; j < 150; j++) {
//             total += Math.sqrt(i + j);
//         }
//         items.push(`Row ${i + 1} - ${total.toFixed(2)}`);
//     }

//     return items;
// };

// return (
//     <div>
//         <h1>useTransition React Hook</h1>
//         <hr />
//         <button onClick={() => {
//             const nextShow = !show;

//             startTransition(() => {
//                 setShow(nextShow);
//                 setPopupItems(nextShow ? buildExpensiveItems() : []);
//             });
//         }}>Click Here to Toggle PopUp</button>
//         {isPending && <p>Loading...</p>}
//         {show && (
//             <div style={{ maxHeight: '300px', maxWidth: '500px', overflow: 'scroll', border: '1px solid #ddd', padding: '8px' }}>
//                 <p>Hello, I am a PopUp with expensive content!</p>
//                 <ul>
//                     {popupItems.map((item, index) => (
//                         <li key={`${item}-${index}`}>{item}</li>
//                     ))}
//                 </ul>
//             </div>
//         )}
//     </div>
// );
// }
