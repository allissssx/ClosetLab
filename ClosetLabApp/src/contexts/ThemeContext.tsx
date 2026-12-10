import { createContext, useContext, useEffect, useState } from "react";
import { darkColors, lightColors } from "../utils/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeColors = typeof lightColors;

type ThemeContextType ={
    isDark: boolean;
    colors: ThemeColors;
    toggleTheme: () => void;
}

const ThemeContex = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: {children: React.ReactNode}){
    const [isDark, setIsDark] = useState(false);
    const [isThemeLoaded, setIsThemeLoaded] = useState(false);

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const storedTheme = await AsyncStorage.getItem("theme");

                if (storedTheme === "dark") {
                    setIsDark(true);
                } else if (storedTheme === "light") {
                    setIsDark(false);
                }
            } catch (error) {
                console.log("Error al cargar el tema:", error);
            } finally {
                setIsThemeLoaded(true);
            }
        };

        loadTheme();
    }, []);

    const toggleTheme = async () => {
        const newTheme = !isDark;

        setIsDark(newTheme);

        try {
            await AsyncStorage.setItem(
                "theme",
                newTheme ? "dark" : "light"
            );
        } catch (error) {
            console.log("Error al guardar el tema:", error);
        }
    };

    const colors = isDark ? darkColors : lightColors;

    if (!isThemeLoaded) {
        return null;
    }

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