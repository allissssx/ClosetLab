import { createContext, useContext, useState } from "react";
import { darkColors, lightColors } from "../utils/colors";


export type ThemeColors = typeof lightColors;

type ThemeContextType ={
    isDark: boolean;
    colors: ThemeColors;
    toggleTheme: () => void;
}

const ThemeContex = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: {children: React.ReactNode}){
    const [isDark, setIsDark] = useState(false);
    const colors = isDark ? darkColors : lightColors;

    const toggleTheme = () => setIsDark((prev)=> !prev);

    return(
        <ThemeContex.Provider value={{isDark, colors, toggleTheme}}>
            {children}
        </ThemeContex.Provider>
    );
}

export const useTheme = () =>{
    const context = useContext (ThemeContex);
    if(!context) throw new Error("useTheme debe usarse dentro de ThemeProvider");
    return context; 
}