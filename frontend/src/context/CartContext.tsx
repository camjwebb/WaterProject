import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem } from "../types/CartItem";

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (projectId: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({children}: {children: ReactNode}) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
        setCart((previousCart) => {
           const existingItem = previousCart.find((x) => x.projectId === item.projectId); 
           const updatedCart = previousCart.map((x) =>
                x.projectId === item.projectId ? {...x, donationAmount: x.donationAmount + item.donationAmount} : x
           );

           return existingItem ? updatedCart : [...previousCart, item];
        });
    };

    const removeFromCart = (projectId: number) => {
        setCart((previousCart) => previousCart.filter((x) => x.projectId !== projectId));
    };

    const clearCart = () => {
        setCart(() => []);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart}}>
        {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}