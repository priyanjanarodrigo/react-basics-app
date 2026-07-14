import { useMemo } from "react";
import type { JSX } from "react/jsx-runtime";

/**
 * DescriptionTheme type defines the possible themes for the DescriptionContent component. 
 * It can be either "light" or "dark".
 */
type DescriptionTheme = "light" | "dark";


/**
 * DescriptionContentProps interface defines the props for the DescriptionContent component. It includes:
 *  - description: A required string that represents the description text to be displayed.
 *  - theme: A required DescriptionTheme that determines the styling of the description content.
 */
interface DescriptionContentProps {
    description: string;
    theme: DescriptionTheme;
}

/**
 * DescriptionContent component to display the description text. (This is a functional component).
 * 
 * @param DescriptionContentProps - Props for the DescriptionContent component.
 * @returns JSX.Element
 */
export const DescriptionContent: React.FC<DescriptionContentProps> = ({ description, theme }): JSX.Element => {

    /* useMemo is a React hook that memoizes the result of a function. It only recomputes the memoized value when one of the dependencies has changed.
       In this case, we are using useMemo to memoize the themeStyles object. The themeStyles object will only be recomputed when the 'theme' prop changes.
       This is important for performance optimization, as it prevents unnecessary re-renders of the component when the 'theme' prop has not changed. */
    const themeStyles = useMemo(() => ({
            backgroundColor: theme === "dark" ? "black" : "white",
            color: theme === "dark" ? "white" : "black",
            border: "5px solid crimson",
            padding: "10px 0",
    }), [theme]);

    /* return calls the JSX to be rendered for the DescriptionContent component */
    return (<p style={themeStyles}>{description}</p>);
}