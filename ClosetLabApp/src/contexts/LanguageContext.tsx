import { createContext, useContext, useEffect, useState } from "react";
import { tranlations } from "../utils/translations";
import { I18n } from "i18n-js"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getLocales } from "expo-localization"

const i18n = new I18n(tranlations);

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
    const [language, setLanguage] = useState<Language>("en");

    useEffect(() => {
        const loadLanguage = async () => {
            const storedLanguage = await AsyncStorage.getItem("language");
            const deviceLanguage = getLocales()?.[0]?.languageCode;

            if (storedLanguage){
                setLanguage(storedLanguage as Language);
                i18n.locale = storedLanguage;
            }else{
                setLanguage(deviceLanguage as Language);
                i18n.locale = deviceLanguage as string;
            }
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