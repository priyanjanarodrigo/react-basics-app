import { type JSX } from "react";
import { ThemeProvider } from "./provider/ThemeProvider";
import ContextConsumerClassComponent from "./contextConsumers/ThemeConsumerClassComponent";
import { ThemeConsumerFunctionalComponent } from "./contextConsumers/ThemeConsumerFunctionalComponent";

/*
===============================================================================================================================================
 Context API in React
===============================================================================================================================================
 
 The Context API is a feature in React that allows you to share data between components without having to pass props down through every level 
 of the component tree. 
 
 It provides a way to create global state that can be accessed by any component in the application, regardless of its position in the 
 component hierarchy.

 The Context API consists of three main components: createContext, Provider, and Consumer.

 1) createContext: 
        This function is used to create a new context object. It takes an optional default value as an argument and returns a context object 
        that can be used to share data between components.
 
 2) Provider: 
        This component is used to provide the context value to its child components. It takes a value prop that contains the data to be shared 
        and wraps the child components that need access to the context.
 
 3) Consumer: 
        This component is used to consume the context value in a child component. It takes a function as a child that receives the context 
        value as an argument and returns the JSX to be rendered.

 The Context API is useful when you have data that needs to be accessed by multiple components at different levels of the component tree. 
 By using the Context API, you can avoid prop drilling and make your code cleaner and more maintainable.
*/
export const ContextApi: React.FC = (): JSX.Element => {
    return (
        <ThemeProvider>
            <h1>useContext - Context API</h1>
            <hr />
            <ThemeConsumerFunctionalComponent />
            <ContextConsumerClassComponent />
        </ThemeProvider>
    );
}
