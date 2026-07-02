import React, { useState } from 'react'
import { Provider } from 'react-redux'
import {store} from "./store/store"
import Header from "./components/Header"
import CartModal from './components/CartModal'
import "./App.css"
import ProductList from './components/ProductList'
function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  return (
    <div>
      <Header onCartClick={()=>setIsCartOpen(true)}/>
        <ProductList/>
        {isCartOpen && <CartModal onClose={()=> setIsCartOpen(false)}/> }
    </div>
  )
}

export default function App(){
  return(
    <Provider store={store}>
      <AppContent/>
    </Provider>
  )
}