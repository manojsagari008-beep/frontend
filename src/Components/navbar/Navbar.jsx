import React from 'react'
import "./navbar.css"
const Navbar = () => {
  return (
    <div className='main'>
        <div className='navbar-1'>
            <img src="https://cdn.worldvectorlogo.com/logos/flipkart.svg" alt="" className='image1'/>
            <div className='search'>
                <input type="text" placeholder='search' className='search-bar'/>
            </div>
            <div className='button'>
                <button className='button-log'>Login</button>
                <button className='button-log'>Cart</button>
                <button className='button-log'>Become a seller</button>
                
            </div>
        </div>
    </div>
  )
}

export default Navbar