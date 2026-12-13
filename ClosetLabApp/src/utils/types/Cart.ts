
export type CartType = {
    id: string;
    user_id: string;
    clothing_id: string;
    quantity: number;
    created_at: string;
};


export type NewCartInput = Pick< CartType, "clothing_id" | "quantity">;