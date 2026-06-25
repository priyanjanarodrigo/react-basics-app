import { Component } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { ThemeUpdateContext } from "../context/ThemeUpdateContext";

/**
 * ThemeConsumerClassComponent is a class component that consumes the ThemeContext and ThemeUpdateContext using the 
 * static method setThemeStyle.
 * 
 * It accesses the current theme value (light or dark) from the context and applies it to the component's styles.
 * 
 * The setThemeStyle method takes a theme value as an argument and returns an object containing the styles based on the theme.
 * If the theme is 'dark', it sets the background color to black and text color to white. If the theme is 'light', it sets
 *  the background color to white and text color to black.
 * 
 * The component can be used in conjunction with the ThemeContext.Provider to apply the appropriate styles based on the current theme.
 */
export default class ThemeConsumerClassComponent extends Component {
    static setThemeStyle(value: string | undefined) {
        return {
            backgroundColor: value === 'dark' ? 'black' : 'white',
            color: value === 'dark' ? 'white' : 'black',
            border: '10px solid green',
        };
    }

    render() {
        return (
            <ThemeContext.Consumer>
                {themeContext => (
                    <ThemeUpdateContext.Consumer>
                        {themeUpdateContext => (
                            <div style={ThemeConsumerClassComponent.setThemeStyle(themeContext.theme)}>
                                <h1>Theme Consumer Class Component</h1>
                                <p>Current theme: {themeContext.theme}</p>
                                <button onClick={themeUpdateContext.toggleTheme}>Toggle Theme</button>
                            </div>
                        )}
                    </ThemeUpdateContext.Consumer>
                )}
            </ThemeContext.Consumer>
        );
    }
}
