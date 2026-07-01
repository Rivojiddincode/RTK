import React from 'react'
import { useSelector } from 'react-redux'
export default function Header({onCartClick}) {
    const cartItems = useSelector((state)=> state.cart.items)
    const totalItems = cartItems.reduce((sum, item)=> sum + item.
quantity, 0)
  return (
    <header className='main-header'>
        <h2>Mening Do'konim</h2>
        <button onClick={onCartClick} className='cart-btn'>Savatcha({totalItems})</button>
    </header>
  )
}
