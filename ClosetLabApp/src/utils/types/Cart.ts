
export type Cart = {
    id: string;
    user_id: string;
    clothing_id: string;
    quantity: number;
    created_at: string;
};


export type NewCartInput = Pick< Cart, "clothing_id" | "quantity">;