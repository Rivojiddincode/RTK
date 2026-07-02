import React from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { updateQuantitiy, removeFromCart } from '../store/cartSlice'
import {MdDelete} from "react-icons/md"
export default function CartModal({onClose}) {
  const cartItems = useSelector((state)=> state.cart.items)
  const dispatch = useDispatch()

  const handlQuantityChange =(id, currentQty, amout)=>{
    dispatch(updateQuantitiy({id , quantity: currentQty + amout}))
  }

  const totalPrice = cartItems.reduce((sum,item)=> sum + (item.price * item.quantity),0)
  return (
   <div className='modal-overlay' onClick={onClose}>
    <div className='modal-content' onClick={(e)=> e.stopPropagation()}>
      <h3>
        Savatchangiz
      </h3>
      <button onClick={onClose} className='close-btn'>X</button>
      {cartItems.length === 0 ?(
        <p className='empty-cart-text'>Savatchangiz hozircha bo'sh</p>
      ) :(
        <div>
          {cartItems.map(item =>(
            <div key={item.id} className='cart-items-row'>
              <span className='item-info'>{item.name}(${item.price})</span>
              <div className='adit-actions'>
                <button className='qty-btn' onClick={() => handlQuantityChange(item.id, item.quantity, -1)}>-</button>
                <span className='item-quantity'>{item.quantity}ta</span>
               <button className='qty-btn' onClick={() => handlQuantityChange(item.id, item.quantity, +1)}>+</button>
               <MdDelete className="delete-btn" onClick={() => dispatch(removeFromCart(item.id))}/>


              </div>

            </div>
          )

          )}
          <div className='total-price-section'>
            Umumiy summa : ${totalPrice}

          </div>
        </div>
      )}

    </div>

   </div>
  )
}
