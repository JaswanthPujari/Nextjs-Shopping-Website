"use client";
import { createContext, useContext, useState } from 'react'

const CartContext = createContext(undefined)

export const CartProvider = ({ children }) => {
  const [cartList, setCartList] = useState([])

  const addToCart = (product) => {
    // Check if product already exists in cart
    setCartList(prev =>
        prev.find(item => item.id === product.id)
          ? prev.map(item =>
              item.id === product.id
                ? {...item, quantity: item.quantity + 1}
                : item,
            )
          : [...prev, product],
      )
  }

  const incrementQuantity = (id) => {
    setCartList(cartList.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  const decrementQuantity = (id) => {
    setCartList(cartList.map(item =>
      item.id === id
        ? { ...item, quantity:  item.quantity - 1 }
        : item
    ).filter(item=>item.quantity>0))
  }

  const deleteCartItem = (id) => {
    setCartList(cartList.filter(item => item.id !== id))
  }

  const clearCart = () => {
    setCartList([])
  }

  const getCartTotal = () => {
    return cartList.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartItemsCount = () => {
    return cartList.length
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addToCart,
        incrementQuantity,
        decrementQuantity,
        deleteCartItem,
        clearCart,
        getCartTotal,
        getCartItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export default CartContext
