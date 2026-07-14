import { useState, type JSX } from "react";
import { List } from "./List";

/*
 ==============================================================================================================================================
 useDeferredValue React Hook
 ==============================================================================================================================================

 The useDeferredValue hook is a React hook that allows you to defer the rendering of a component until after a certain amount of time has passed.
 This can be useful for improving the performance of your application, especially when dealing with expensive computations or rendering 
 large lists of data.

 The useDeferredValue hook takes two arguments: the value to defer and an optional timeout in milliseconds. If the timeout is not provided, 
 the default value is 0, which means that the component will be rendered immediately.

 When the value changes, the useDeferredValue hook will wait for the specified timeout before updating the component. If the value changes again 
 before the timeout has elapsed, the previous update will be cancelled and a new timeout will be started.

 By deferring non-urgent state updates, you can keep the UI responsive and provide a better user experience. This is particularly useful when dealing 
 with expensive computations or rendering large lists of data, as it allows you to prioritize urgent updates and avoid blocking the main thread.

 Example Usage: In the example below, we use the useDeferredValue hook to defer the rendering of a component that generates a large list of items
 based on user input. The input state is updated immediately, while the expensive list generation is deferred until after the specified timeout, 
 allowing the UI to remain responsive during the update.

  The difference between useDeferredValue and debouncing is that useDeferredValue is a React hook that defers the rendering of a component until after 
  a certain amount of time has passed, while debouncing is a technique that limits the rate at which a function can be called. Debouncing is typically 
  used to prevent a function from being called too frequently, such as when handling user input events.

  In summary, useDeferredValue is a React hook that defers the rendering of a component, while debouncing is a technique that limits the rate at which 
  a function can be called. Both techniques can be used to improve performance and responsiveness in web applications. 
*/
export const UseDeferredValue: React.FC = (): JSX.Element => {

    const [input, setInput] = useState<string>('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    }

    return (
        <div>
            <h1>useDeferredValue React Hook</h1>
            <hr />
            <div>
                <input
                    type="text"
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Type something..."
                />

                {/* We have defined useDeferredValue in the List component, which is used to defer the rendering of the list until after a certain amount of 
                    time has passed, improving performance. The input state is updated immediately, while the expensive list generation is deferred until after
                    the specified timeout, allowing the UI to remain responsive during the update. */}
                <List input={input} />
            </div>
        </div>
    );
}
