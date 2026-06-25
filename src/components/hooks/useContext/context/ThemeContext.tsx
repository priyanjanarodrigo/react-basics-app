import { createContext } from "react";

/**
 * ThemeContextType is an interface that defines the shape of the context value for the ThemeContext.
 * It has a single property 'theme' which can be either 'light' or 'dark'.
 */
interface ThemeContextType {
    theme: 'light' | 'dark';
}

/**
 * The ThemeContext is a React context that provides a way to share the theme value (light or dark) between components 
 * without having to pass props down through every level of the component tree.
 * 
 * The ThemeContext is created using the createContext function from React. 
 * 
 * The ThemeContext can be consumed by any child component using the useContext hook, allowing them to access the current 
 * theme value without having to pass it down through props.
 */
export const ThemeContext = createContext<ThemeContextType>({ theme: 'light' });
