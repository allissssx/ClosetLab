
import React, { createContext, useContext, useState } from "react";
import { clothes as initialClothes, Clothes } from "../utils/prendas";

type ClothesContextType = {
    clothesList: Clothes[];
    addClothing: (clothing: Omit<Clothes, "id">) => void;
};

const ClothesContext = createContext<ClothesContextType | null>(null);

export function ClothesProvider({ children }: {children: React.ReactNode}) {
    const [clothesList, setClothesList] = useState<Clothes[]>(initialClothes);

    const addClothing = (clothing: Omit<Clothes, "id">) => {
    const newClothing: Clothes = {
        ...clothing,
        id: Date.now().toString()
    };

    setClothesList(previous => [...previous, newClothing]);
    };

    return (
        <ClothesContext.Provider value={{ clothesList, addClothing }}>
            {children}
        </ClothesContext.Provider>
    );
}

export const useClothes = () => {
    const context = useContext(ClothesContext);
    if (!context) throw new Error("useClothes debe usarse dentro de ClothesProvider");
    return context;
};
