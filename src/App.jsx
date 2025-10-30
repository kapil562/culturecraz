import React from 'react'
import {HashRouter,Routes,Route} from 'react-router-dom'
import Header from './Pages/Header'
import Home from './Pages/Home'
import Testing from './Pages/Testing'
import Login from './Pages/Login'
import Footer from './Pages/Footer'
import SignUp from './Pages/SignUp'
import Suit from './Pages/Suit'
import Kurtas from './Pages/Kurtas'
import Saree from './Pages/Saree'
import Dresses from './Pages/Dresses'
import PluseSize from './Pages/PluseSize'
import Lehenga from './Pages/Lehenga'
import Loungewear from './Pages/Loungewear'
import ViewsProduct from './Pages/ViewsProduct'
import Cart from './Pages/Cart'
import Profile from './Pages/Profile'
import Order from './Pages/Order'
import Wishlist from './Pages/Wishlist'


function App() {
  return (
    <div>
 
      <HashRouter>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/test'  element={<Testing/>}/>
      <Route path='/Login'  element={<Login/>}/>
      <Route path='/SignUp'  element={<SignUp/>}/>
      <Route path='/Suit'  element={<Suit/>}/>
      <Route path='/Kurtas'  element={<Kurtas/>}/>
      <Route path='/Saree'  element={<Saree/>}/>
      <Route path='/Dresses'  element={<Dresses/>}/>
      <Route path='/PluseSize'  element={<PluseSize/>}/>
      <Route path='/Loungewear'  element={<Loungewear/>}/>
      <Route path='/Lehenga'  element={<Lehenga/>}/>
      <Route path='/ViewsProduct'  element={<ViewsProduct/>}/>
      <Route path='/Cart'  element={<Cart/>}/>
      <Route path='/Profile'  element={<Profile/>}/>
      <Route path='/Order'  element={<Order/>}/>
      <Route path='/Wishlist'  element={<Wishlist/>}/>

     

      </Routes>
      </HashRouter>
     
    </div>
  )
}

export default App
