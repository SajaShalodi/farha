import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState({
        colors: {
            primary: '#FFC0CB',
            accent: '#FFD700',
            background: '#FFFFFF'
        }
    });

    return ( <
        ThemeContext.Provider value = {
            { theme, setTheme } } > { children } <
        /ThemeContext.Provider>
    );
};

export { ThemeContext };