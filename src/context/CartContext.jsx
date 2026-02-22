import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('culinaryCart');
        return saved ? JSON.parse(saved) : [];
    });

    const [toastMessage, setToastMessage] = useState(null);

    useEffect(() => {
        localStorage.setItem('culinaryCart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item) => {
        setCart(prev => [...prev, item]);
        showToast(`Added ${item.name} to cart`);
    };

    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    const clearCart = () => {
        setCart([]);
    };

    const showToast = (message) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(null), 3500);
    };

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, subtotal, tax, total, toastMessage }}>
            {children}
        </CartContext.Provider>
    );
};
