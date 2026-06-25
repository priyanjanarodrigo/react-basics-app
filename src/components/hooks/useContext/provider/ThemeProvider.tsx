import { useState, type JSX, type ReactNode } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { ThemeUpdateContext } from "../context/ThemeUpdateContext";

/**
 * ThemeProvider component that provides the theme context and theme update context to its children.
 * It uses the useState hook to manage the current theme state (light or dark) and provides a toggleTheme function to switch between themes.
 * 
 * @param children - The children components that will have access to the theme context.
 * @returns JSX.Element - The ThemeProvider component that wraps its children with the ThemeContext and ThemeUpdateContext providers.
 */
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }): JSX.Element => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () => setIsDarkMode(prevIsDarkMode => !prevIsDarkMode);

    return (
        <ThemeContext.Provider value={{ theme: isDarkMode ? 'dark' : 'light' }}>
            <ThemeUpdateContext.Provider value={{ toggleTheme }}>
                {children}
            </ThemeUpdateContext.Provider>
        </ThemeContext.Provider>
    );
}
