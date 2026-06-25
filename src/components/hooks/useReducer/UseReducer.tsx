import { useReducer, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import { ToDoItem } from "./components/ToDoItem";
import { EMPTY_STRING } from "../../../util/constants";

/*
 ===============================================================================================================================================
 useReducer React Hook
 ===============================================================================================================================================
 
 useReducer is a React hook that allows you to manage state in a functional component using a reducer function. 

 useReducer is similar to the Redux pattern, where you define a reducer function that takes the current state and an action, and returns a new 
 state based on the action type.

 useReducer can be considerd as a more powerful alternative to useState, especially when dealing with complex state logic or when the next state
 depends on the previous state.
 
 The useReducer hook takes three arguments as follows:

    1) Reducer function: 
        A function that takes the current state and an action as arguments, and returns the new state based on the action type.

    2) Initial state: 
        The starting value for the state.

    3) Optional initializer function:
        A function that can be used to initialize the state based on the initial state value. This is useful when the initial state is derived 
        from props or other external data.

 The useReducer hook returns an array with two elements as follows:
    
    1) Current state: 
        The current value of the state managed by the reducer.

    2) Dispatch function: 
        A function that is used to send actions to the reducer. The dispatch function takes an action object as an argument, 
        which typically contains a type property that describes the action being performed, and any additional data needed to update the state.
*/


/**
 * A constant object that defines the action types for the reducer. Each action type is represented as a string.
 *
 * @constant
 * @type {Object}
 * @property {string} INCREMENT - Action type for incrementing the count.
 * @property {string} DECREMENT - Action type for decrementing the count.
 */
const ACTIONS = {
    INCREMENT: "INCREMENT",
    DECREMENT: "DECREMENT"
};

/**
 * Reducer function for managing the state of the counter. Reducer functions are pure functions that take the current state and an action 
 * as arguments, and return a new state based on the action type.
 * 
 * @param state - The current state of the counter.
 * @param action - The action to be performed on the state.
 * @returns The new state after applying the action.
 */
const reducer = (state: { count: number, description: string | null }, action: { type: typeof ACTIONS[keyof typeof ACTIONS] }) => {
    switch (action.type) {
        case ACTIONS.INCREMENT:
            return { ...state, count: state.count + 1 };
        case ACTIONS.DECREMENT:
            return { ...state, count: state.count - 1 };
        default:
            return state;
    }
};

// ToDo Reducer Example ------------------------------------------------------------------------------------------------------------------------

/**
 * A constant object that defines the action types for the todo reducer. Each action type is represented as a string.
 *
 * @constant
 * @type {Object}
 * @property {string} ADD_TODO - Action type for adding a todo item.
 * @property {string} REMOVE_TODO - Action type for removing a todo item.
 */
const TODO_ACTIONS = {
    ADD_TODO: "ADD_TODO",
    TOGGLE_TODO: "TOGGLE_TODO",
    REMOVE_TODO: "REMOVE_TODO"
};

interface ToDoPayload {
    id: number;
    name?: string | null;
    isComplete?: boolean;
}

/**
 * Reducer function for managing the state of the todo list. Reducer functions are pure functions that take the current state and an action 
 * as arguments, and return a new state based on the action type.
 * 
 * @param state - The current state of the todo list.
 * @param action - The action to be performed on the state.
 * @returns The new state after applying the action.
 */

const toDoReducer = (state: Array<ToDoPayload>, action: { type: typeof TODO_ACTIONS[keyof typeof TODO_ACTIONS], payload: ToDoPayload }) => {
    switch (action.type) {
        case TODO_ACTIONS.ADD_TODO:
            return action.payload ? [...state, action.payload] : state;
        case TODO_ACTIONS.TOGGLE_TODO:
            return state.map(todo => todo.id === action.payload.id ? { ...todo, isComplete: !todo.isComplete } : todo);
        case TODO_ACTIONS.REMOVE_TODO:
            return state.filter(todo => todo.id !== action.payload.id);
        default:
            return state;
    }
}


export const UseReducer: React.FC = (): JSX.Element => {
    /* 
     The useReducer hook is used to manage the state of the count variable. It takes two arguments: the reducer function and the initial state.
     
     It returns an array with two elements: the current state and a dispatch function that can be used to send actions to the reducer.
 
     Whenever we want to update the state, we call the dispatch function with an action object that describes the type of action we want to perform.
     Then, dispatch will call the reducer function with the current state and the action object, and the reducer will return a new state based 
     on the action type.
    */
    const [state, dispatch] = useReducer(reducer, { count: 0, description: "This is a counter" });

    /* dispatch function is used to send actions to the reducer. We pass an action object with a type property to describe the action */
    const handleIncrement = () => (dispatch({ type: ACTIONS.INCREMENT }));
    const handleDecrement = () => (dispatch({ type: ACTIONS.DECREMENT }));


    /* 
      ToDo Example ----------------------------------------------------------------------------------------------------------------------------
 
      In this example, we will use the useReducer hook to manage the state of a todo list. The state will be an array of todo items, and we will 
      define actions for adding and removing todo items. We will also use the useState hook to manage the input field for adding new todo items. 
]   */

    // toDoText is to hold the current value of the input field for adding a new todo item. It is initialized as an empty string.  
    const [todoText, setTodoText] = useState(EMPTY_STRING);

    const [toDos, dispatchTodos] = useReducer(toDoReducer, [] as Array<ToDoPayload>);

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault(); // Prevent the default form submission behavior. This will prevent the page from reloading when the form is submitted.
        if (todoText.trim() === EMPTY_STRING) return; // If the input field is empty, do not add a new todo item. This will prevent adding empty todo items to the state.
        dispatchTodos({ type: TODO_ACTIONS.ADD_TODO, payload: { id: Date.now(), name: todoText, isComplete: false } }); // Dispatch an action to add a new todo item to the state. The action type is ADD_TODO, and the payload contains the name of the new todo item.
        setTodoText(""); // Clear the input field after adding the todo item
    }

    const handleToggle = (id: number) => {
        // Dispatch an action to toggle the completion status of a todo item. The action type is TOGGLE_TODO, and the payload contains the id of the todo item to be toggled.
        dispatchTodos({ type: TODO_ACTIONS.TOGGLE_TODO, payload: { id } });
    }

    const handleDelete = (id: number) => {
        // Dispatch an action to remove a todo item. The action type is REMOVE_TODO, and the payload contains the id of the todo item to be removed.
        dispatchTodos({ type: TODO_ACTIONS.REMOVE_TODO, payload: { id } });
    }

    return (
        <div>
            <h1>useReducer</h1>
            <hr />

            {/* Counter Example ------------------------------------------------------------------------------------------------------------------------ */}
            <h2>Counter Example</h2>
            <button onClick={handleDecrement}>Decrement</button>
            <span> {JSON.stringify(state)} </span>
            <button onClick={handleIncrement}>Increment</button>
            <hr />

            {/* ToDo Example --------------------------------------------------------------------------------------------------------------------------- */}
            <h2>Todo Example</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" value={todoText} placeholder="Enter a todo" onChange={e => setTodoText(e.target.value)} />
            </form>
            <h3>Available ToDo Items :</h3>
            {toDos?.map(toDoPayload => (
                <ToDoItem
                    key={toDoPayload.id}
                    id={toDoPayload.id}
                    name={toDoPayload?.name || EMPTY_STRING}
                    isComplete={toDoPayload?.isComplete || false}
                    onToggle={() => handleToggle(toDoPayload.id)}
                    onDelete={() => handleDelete(toDoPayload.id)}
                />
            ))}
        </div>
    );
}
