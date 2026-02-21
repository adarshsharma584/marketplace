import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
    isOpen: false
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existItem = state.cartItems.find((x) => x._id === item._id);

            if (existItem) {
                state.cartItems = state.cartItems.map((x) =>
                    x._id === existItem._id ? { ...item, quantity: (x.quantity || 1) + (item.quantity || 1) } : x
                );
            } else {
                state.cartItems.push(item);
            }
            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },
        updateCartQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            state.cartItems = state.cartItems.map((x) =>
                x._id === id ? { ...x, quantity: Math.max(1, quantity) } : x
            );
            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        },
        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cart');
        },
        toggleCart: (state) => {
            state.isOpen = !state.isOpen;
        }
    }
});

export const { addToCart, removeFromCart, updateCartQuantity, clearCart, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
