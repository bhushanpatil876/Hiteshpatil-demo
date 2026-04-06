import React from 'react'
import {Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import contact from './Pages/contact'
import Navbar from './Pages/Components/Navbar'
import Product from './Pages/Product'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/contact' element={<contact />}/>
        <Route path='/about' element={<About />}/>
         <Route path='/product' element={<Product />}/>
      </Routes>
     
    </div>
  )
}

export default App
