import React, { createContext, useContext, useState } from "react";
import { Clothes } from "../utils/prendas";

export type CartItem = {
    clothing: Clothes;
    quantity: number;
};

type CartContextType = {
    cartItems: CartItem[];
    addToCart: (clothing: Clothes) => void;
    removeFromCart: (id: string) => void;
    decreaseQuantity: (id: string) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const addToCart = (clothing: Clothes) => {
        setCartItems((previous) => {
            const exists = previous.some(
                (item) => item.clothing.id === clothing.id);

            if (exists) {
                return previous.map((item) =>
                    item.clothing.id === clothing.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            }

            return [...previous, { clothing, quantity: 1 }];
        });
    };

    const removeFromCart = (id: string) => {
        setCartItems((previous) =>
        previous.filter((item) => item.clothing.id !== id)
        );
    };

    const decreaseQuantity = (id: string) => {
        setCartItems((previous) =>
        previous.map((item) =>
            item.clothing.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0)
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cartItems.reduce(
        (total, item) =>
        total + (item.clothing.precio ?? 0) * item.quantity,
        0
    );

    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, decreaseQuantity,
            clearCart, totalItems, totalPrice,}}>
        {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
    return context;
}