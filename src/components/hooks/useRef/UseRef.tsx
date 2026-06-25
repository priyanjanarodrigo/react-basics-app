import { useEffect, useRef, useState, type JSX } from 'react';

export const UseRef: React.FC = (): JSX.Element => {
    /*
      ===============================================================================================================================================
      useRef React Hook
      ===============================================================================================================================================
      
      useRef is a React hook that allows you to create a mutable reference to a DOM element or a value that persists across renders. 
      It returns an object with a current property that can be used to access the referenced value or DOM element.

      The useRef hook is useful when you need to access a DOM element directly, such as when you want to focus an input field or measure 
      the size of an element. It can also be used to store a value that should persist across renders, such as a timer ID or a previous 
      state value.

      References:
        - Web Dev Simplified : https://www.youtube.com/watch?v=t2ypzz6gJm0&list=PLZlA0Gpn_vH8EtggFGERCwMY5u5hOjf-h&index=4
    */

    const [name, setName] = useState('');

    /* 
      Worst way to get the render count of a component is to use a state variable and update it on every render. This will cause an 
      infinite loop of re-renders, because updating the state variable will trigger a re-render, which will update the state variable 
      again, and so on. This is not a good practice and should be avoided. 

      Following code will cause an infinite loop of re-renders and should be avoided:

        const [renderCount, setRenderCount] = useState(0);
        setRenderCount(prevRenderCount => prevRenderCount + 1);

      The best way to get the render count of a component is to use a ref variable. The ref variable will persist across renders
      and will not cause a re-render. 
    */

    // Using useRef to get the render count of a component ----------------------------------------------------------------------------------

    /* The useRef hook is used to create a ref variable called renderCount. The current property of the ref variable is initialized to 0.
       The useEffect hook is used to increment the current property of the renderCount ref variable on every render. 
       Since the ref variable does not cause a re-render, it will not cause an infinite loop of re-renders. */
    const renderCount = useRef(0);
    useEffect(() => {
        /* We can increment the current property as many times as we want, and it will not cause a re-render. The current property 
           will persist across renders and will always hold the latest value. */
        renderCount.current += 1;
    });

    // Using useRef to access a DOM element directly (to reference elements inside the component)  --------------------------------------

    /* The useRef hook can also be used to access a DOM element directly. In this case, we can create a ref variable and attach it to 
       a DOM element using the ref attribute. This allows us to access the DOM element directly and perform actions on it, such as 
       focusing an input field or measuring its size. */
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocusInput = () => {
        /* We can access the DOM element directly using the current property of the ref variable. In this case, we can call 
           the focus method on the input element to focus it. */
        inputRef.current?.focus();
    }

    // Using useRef to store a value that persists across renders (to reference values inside the component) --------------------------------

    /* The useRef hook can also be used to store a value that persists across renders. This is useful when you want to keep track of a value
       that should not trigger a re-render when it changes. For example, you can use a ref variable to store a timer ID or a previous \\
       state value. */
    const previousName = useRef<string>('');

    useEffect(() => {
        /* We can update the current property of the ref variable to store the previous value of the name state variable. This allows us to 
           keep track of the previous value of name without causing a re-render. */
        previousName.current = name;
    }, [name]);

    return (
        <div>
            <h1>useRef</h1>
            <hr />

            <h2>Tracking Render Count</h2>
            Input Name: <input type="text" placeholder="Enter your name" value={name} onChange={e => setName(e?.target?.value || '')} />
            <p>My name is {name} and it used to be {previousName.current}</p>
            <div>I rendered {renderCount.current} times</div>
            <hr />

            <h2>Accessing DOM Element Directly</h2>

            {/* Inside any html element, we can attach a ref to access the DOM element directly */}
            <input ref={inputRef} type="text" placeholder="Focus me using the button" />
            <button onClick={handleFocusInput}>Focus Input</button>
        </div>
    );
}
