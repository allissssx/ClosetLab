import React, { createContext, useContext, useState } from "react";

export type Outfit = {
    id: string;
    name: string;
    clothingIds: string[];
};

type OutfitsContextType = {
    savedOutfits: Outfit[];
    addOutfit: (clothingIds: string[]) => void;
    removeOutfit: (id: string) => void;
};

const OutfitsContext = createContext<OutfitsContextType | null>(null);

export function OutfitsProvider({ children }: {children: React.ReactNode}) {
    const [savedOutfits, setSavedOutfits] = useState<Outfit[]>([]);

    const addOutfit = (clothingIds: string[]) => {
        const newOutfit: Outfit = {
            id: Date.now().toString(),
            name: `Conjunto ${savedOutfits.length + 1}`,
            clothingIds: [...clothingIds],
        };

        setSavedOutfits(previous => [...previous, newOutfit]);
    };

    const removeOutfit = (id: string) => {
        setSavedOutfits(previous =>
            previous.filter(outfit => outfit.id !== id)
        );
    };

    return (
        <OutfitsContext.Provider value={{ savedOutfits, addOutfit, removeOutfit }}>
            {children}
        </OutfitsContext.Provider>
    );
}

export function useOutfits() {
    const context = useContext(OutfitsContext);
    if (!context) throw new Error("useOutfits debe usarse dentro de OutfitsProvider");
    return context;
}