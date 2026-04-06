import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import {Route, Routes} from 'react-router-dom'
import About from './Pages/about'
import Notfo from './Pages/Notfo'
import Product from './Pages/product'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'

import Course from './Pages/Course'
import Navbar2 from './Components/Navbar2'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
         <Route path='/course' element={<Course />} />
        <Route path='/product' element={<Product />}>
         <Route path='men' element={<Men />} />
         <Route path='women' element={<Women />} />
         <Route path='kids' element={<Kids />} />
        </Route>
        
        
        <Route path='*' element={<Notfo />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
