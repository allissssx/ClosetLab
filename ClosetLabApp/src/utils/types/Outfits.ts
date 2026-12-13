

export type Outfit = {
    id: string;
    user_id: string;
    name: string;
    clothes: string[];
    created_at: string;
};


export type NewOutfitInput = Pick< Outfit, "name" | "clothes">;