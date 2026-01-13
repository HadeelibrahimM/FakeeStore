import { createContext, useState } from 'react'

export const CartContext = createContext()

export default function CartContextProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (product) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id)
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { ...product, quantity: 1 }]
        })
    }

    const removeFromCart = (productId) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === productId)
            if (existingItem && existingItem.quantity > 1) {
                return prev.map(item =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
            }
            return prev.filter(item => item.id !== productId)
        })
    }

    const deleteFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item.id !== productId))
    }

    const getCartCount = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0)
    }

    const getItemQuantity = (productId) => {
        const item = cartItems.find(item => item.id === productId)
        return item ? item.quantity : 0
    }

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            deleteFromCart,
            getCartCount,
            getItemQuantity
        }}>
            {children}
        </CartContext.Provider>
    )
}
