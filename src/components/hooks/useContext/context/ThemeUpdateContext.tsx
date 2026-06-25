import { createContext } from "react";

/**
 * ThemeUpdateContextType is an interface that defines the shape of the context value for the ThemeUpdateContext.
 * It has a single property 'toggleTheme' which is a function that toggles the theme.
 */
interface ThemeUpdateContextType {
    toggleTheme: () => void;
}

/**
 * The ThemeUpdateContext is a React context that provides a way to share the toggleTheme function between components
 * without having to pass props down through every level of the component tree.
 * 
 * The ThemeUpdateContext is created using the createContext function from React. 
 * 
 * The ThemeUpdateContext can be consumed by any child component using the useContext hook, allowing them to access the toggleTheme
 * function without having to pass it down through props.
 */
export const ThemeUpdateContext = createContext<ThemeUpdateContextType>({ toggleTheme: () => { } });