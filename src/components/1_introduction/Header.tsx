import type { JSX } from "react/jsx-runtime";
import { DescriptionContent } from "./DescriptionContent";

/*
 ==============================================================================================================================================
 React Components And Core Fundamentals Related
 ==============================================================================================================================================

 > What is a React component ?
 ----------------------------------------

  * React Component is a reusable piece of code that represents a part of the user interface (UI) in a React application. It is a JavaScript 
    function or class that returns a React element, which describes what should be rendered on the screen. 
    
  * Components can accept inputs called "props" and can manage their own state, allowing for dynamic and interactive UIs.

  * React components can be classified into two main types:

    1. Functional Components: 
        These are JavaScript functions that accept props as an argument and return React elements. They are simpler and easier to read, 
        and they can use hooks to manage state and side effects.
    
    2. Class Components: 
        These are ES6 classes that extend the React.Component class. They have a render method that returns React elements and can manage 
        state and lifecycle methods. Class components are less commonly used in modern React development, as functional components with hooks
        have become the preferred approach.

  * Components can be composed together to build complex UIs, and they promote reusability, maintainability, and separation of concerns in 
    a React application.
*/

/* 
 Props interface for the Header component 
 ----------------------------------------

 This interface defines the shape of the props that the Header component expects. It includes:

  -  headingText: A required string that represents the main heading text to be displayed in the header.

  -  description: An optional string that provides additional information or context about the heading. 
                  If provided, it will be displayed below the heading.
*/
interface HeaderProps {
    headingText: string;
    description?: string;
}

/**
 * Header component to display a heading and an optional description. (This is a functional component)
 * 
 * @param HeaderProps - Props for the Header component.
 * @returns JSX.Element
 */
export const Header: React.FC<HeaderProps> = ({
    headingText,
    description,
}): JSX.Element => {

    /* return calls the JSX to be rendered for the Header component */
    return (
        /* The <> and </> are React fragments, which allow you to group multiple elements without adding extra nodes to the DOM */
        <>
            <h1>{headingText}</h1>
            <hr />
            {/* 
                Conditional Rendering 
                -------------------------

                Conditional rendering is a technique in React that allows you to render different elements or components based on certain conditions.
                In this case, we are using conditional rendering to display the DescriptionContent component only if the description prop is provided.

                If the description prop is not provided, the DescriptionContent component will not be rendered, and nothing will be displayed in its 
                place. This is achieved using the && operator, which checks if the description prop is truthy before rendering the DescriptionContent
                component.

                Nested Components
                -------------------------

                In terms of nested components, the Header component is the parent component, and the DescriptionContent component is the child component.
                
                The Header component passes the description prop down to the DescriptionContent component, allowing it to access and display the 
                description text. This is an example of how components can be composed together in React to create more complex UIs.
            */}
            {description && <DescriptionContent description={description} theme="dark" />}
        </>
    )
}