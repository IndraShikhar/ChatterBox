'use client'

import { createContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function useTheme() {
    return useContext(ThemeContext);
}


export default function ThemeWrapper({ children }) {
    const [theme, setTheme] = useState('light');

    // useEffect(() => {
    //     const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? 'dark' : 'light';
    //     setTheme(systemTheme);
    //     document.documentElement.setAttribute('data-theme', systemTheme);
    // }, []);

    // Optional: listen to system change (if no manual override)
    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = e => {
            const systemTheme = e.matches ? "dark" : "light";
            const storedTheme = localStorage.getItem("theme");
            if (!storedTheme) {
                setTheme(systemTheme);
                document.documentElement.setAttribute("data-theme", systemTheme);
            }
        };
        media.addEventListener("change", handleChange);
        return () => media.removeEventListener("change", handleChange);
    }, []);

    return (
        <ThemeContext.Provider value={{}}>
            {children}
        </ThemeContext.Provider>
    );
}