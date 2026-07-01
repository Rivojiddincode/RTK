import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
const dummyProducts=[
    {id: 1, name: 'iPhone 15 Pro', price: 1200},
    {id: 2, name: 'MacBook Air M3', price: 1400},
    {id: 3, name: 'AirPods Pro 2', price: 250}

]
export default function ProductList() {
    const dispatch =useDispatch()
  return (
    <div className='products-container'> 
    <h3>Mahsulotlar</h3>
    <div className='products-grid'>
        {dummyProducts.map(product => (
            <div key={product.id} className='product-card'>
                <h4>{product.name}</h4>
                <p className='product-price'>${product.price}</p>
                <button onClick={()=> dispatch(addToCart(product))} className='add-to-cart-btn'>Savatga qo'shish</button>

            </div>
        ))}

    </div>

    </div>
  )
}
