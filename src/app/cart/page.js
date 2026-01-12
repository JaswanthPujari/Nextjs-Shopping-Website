"use client";
import { useCart } from "../context/cartContext";
import ProtectedRoute from "../components/ProtectedRoute";
import './page.css';
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import { IoIosRemoveCircle } from "react-icons/io";
export default function Cart() {
  const{cartList,incrementQuantity,decrementQuantity,deleteCartItem,getCartTotal,getCartItemsCount,clearCart} = useCart();
  return (
    <ProtectedRoute>
      <div className="cart-container">
      <h1>Cart Page</h1>
      <h1>Cart ({getCartItemsCount()} items)</h1>
      {cartList.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="cart-list">
          <div className="clear">
          <button onClick={()=>clearCart()} className="clear1">Clear All</button>
         </div> {cartList.map(item => (
            <div key={item.id} className="bgcart">
              <img src={item.imageUrl} alt={item.title} className="cart-img"/>
              <h3 className="title">{item.title}</h3>
              <p className="price">Price: ${item.price*item.quantity}</p>
              <div className="quantity-container">
                <button className="quantity-controller-button" onClick={() => decrementQuantity(item.id)}><BsDashSquare/></button>
                <span>Quantity: {item.quantity}</span>
                <button className="quantity-controller-button" onClick={() => incrementQuantity(item.id)}><BsPlusSquare/></button>
              </div>
              <button onClick={()=>deleteCartItem(item.id)} className="quantity-controller-button"><IoIosRemoveCircle/></button>
            </div>
          ))}
          <h1>Total Price:{getCartTotal()}</h1>
          </div>
      )}
      </div>
    </ProtectedRoute>
  )
}
