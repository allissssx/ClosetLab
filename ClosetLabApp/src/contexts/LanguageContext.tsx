import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../utils/translations";
import { I18n } from "i18n-js"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getLocales } from "expo-localization"

const i18n = new I18n(translations);

i18n.defaultLocale = "es";
i18n.enableFallback = true;

type Language = "es" | "en";

type LanguageContextType = {
    language: Language;
    changeLanguage: (lng: Language) => void;
    clearLanguage: () => void;
}

const LanguageContex = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: {children: React.ReactNode}){
    const [language, setLanguage] = useState<Language>("es");

    useEffect(() => {
        const loadLanguage = async () => {
            const storedLanguage = await AsyncStorage.getItem("language");
            const deviceLanguage = getLocales()?.[0]?.languageCode;

            const selectedLanguage: Language =
            storedLanguage === "es" || storedLanguage === "en"
            ? storedLanguage
            : deviceLanguage === "en"
                ? "en"
                : "es";

        setLanguage(selectedLanguage);
        i18n.locale = selectedLanguage;
        };

        loadLanguage();
    }, [])

    const changeLanguage = async (lng: Language) =>{
        setLanguage(lng);
        i18n.locale = lng;
        await AsyncStorage.setItem("language", lng);
    }

    const clearLanguage = async () =>{
        await AsyncStorage.removeItem("language");

        const deviceLanguage = getLocales()?.[0]?.languageCode;

        const selectedLanguage: Language = deviceLanguage === "en" ? "en" : "es";

        setLanguage(selectedLanguage);
        i18n.locale = selectedLanguage;
    }


    return(
        <LanguageContex.Provider value={{language, changeLanguage, clearLanguage}}>
            {children}
        </LanguageContex.Provider>
    );
}

export const useLanguage= () =>{
    const context = useContext (LanguageContex);
    if(!context) throw new Error("useLanguage debe usarse dentro de LanguageProvider");
    return context; 
}

export {i18n};