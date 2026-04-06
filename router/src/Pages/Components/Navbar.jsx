import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
       <div className='nav'>
        <h3>Hello</h3>
        <div>
          <Link to='/'>Home</Link>
          <Link to='/'>About</Link>
          <Link to='/'>contact</Link>
          <Link to='/'>Product</Link>
        </div>
    </div>
  )
}

export default Navbar
