import { useContext, type JSX } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { ThemeUpdateContext } from "../context/ThemeUpdateContext";

/*
 ============================================================================================================================================
 ThemeConsumerFunctionalComponent
 ============================================================================================================================================
 
    ThemeConsumerFunctionalComponent is a functional component that consumes the ThemeContext and ThemeUpdateContext using the useContext hook.
    It accesses the current theme value (light or dark) from the context and applies it to the component's styles.

    The setThemeStyle function takes a theme value as an argument and returns an object containing the styles based on the theme.
    If the theme is 'dark', it sets the background color to black and text color to white. If the theme is 'light', it sets
    the background color to white and text color to black.

    The component can be used in conjunction with the ThemeContext.Provider to apply the appropriate styles based on the current theme.
*/
export const ThemeConsumerFunctionalComponent: React.FC = (): JSX.Element => {

    const setThemeStyle = (value: string | undefined) => {
        return {
            backgroundColor: value === 'dark' ? 'black' : 'white',
            color: value === 'dark' ? 'white' : 'black',
            border: '10px solid red',
        };
    }

    /*
     ============================================================================================================================================
     useContext React Hook
     ============================================================================================================================================
     
     useContext is a React hook that allows you to access the value of a context in a functional component. It takes a context object as an 
     argument and returns the current value of that context.
    
     The context object is created using the createContext function from React, and it can be used to share data between components 
     without having to pass props down through every level of the component tree.
     
     The useContext hook is useful when you have a value that needs to be accessed by multiple components at different levels of the component tree. 
     By using useContext, you can avoid prop drilling and make your code cleaner and more maintainable.
     
     References:
       - Web Dev Simplified : https://www.youtube.com/watch?v=5LrDIWkK_Bc&list=PLZlA0Gpn_vH8EtggFGERCwMY5u5hOjf-h&index=5
     
    ------------------------------------------------------------------------------------------------------------------------------------------------
    
     Here, we are using the useContext hook to consume the ThemeContext and ThemeUpdateContext in the ThemeConsumerFunctionalComponent.
    
     The useContext hooks allow us to access the current theme value (light or dark) and the toggleTheme function from the context, respectively.
    
     Importantly, ThemeConsumerFunctionalComponent does not receive the theme value as a prop. Instead, it accesses the theme value directly from 
     the ThemeContext and ThemeUpdateContext using the useContext hook. This allows the component to consume the context value without having to 
     pass it down through props, making the code cleaner and more maintainable.   
    */
    const themeContext = useContext(ThemeContext);
    const themeUpdateContext = useContext(ThemeUpdateContext);

    return (
        <div style={setThemeStyle(themeContext?.theme)}>
            <h1>Theme Consumer Functional Component</h1>
            <p>Current theme: {themeContext?.theme}</p>
            <button onClick={themeUpdateContext?.toggleTheme}>Toggle Theme</button>
        </div>
    );
}