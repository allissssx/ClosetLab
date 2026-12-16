
export const CLOTHING_CATEGORIES = [
    "Top",
    "Bottom",
    "Calzado",
    "Accesorio",
    "Vestido"
] as const;

export type ClothingCategory =
    typeof CLOTHING_CATEGORIES[number];

export type Clothing = {
    id: string;
    user_id: string;
    name: string;
    category: ClothingCategory;
    image: string;
    talla: string;
    estado: string;
    venta: boolean;
    precio: number | null;
    created_at: string;
};


export type NewClothingInput = Pick< Clothing, "user_id" | "name" | "category" | "image" | "talla" | "estado" | "venta" | "precio">;
export type UpdateClothingInput = Pick< Clothing, "name" | "category" | "image" | "talla" | "estado" | "venta" | "precio">;