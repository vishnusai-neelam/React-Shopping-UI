import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
        <div className='left'>
            <div className='title'>
                <h3>My Shop</h3>
            </div>
        </div>
        <div className='center'>
            <ul>    
                <li>Men</li>
                <li>Women</li>
                <li>Kids</li>
                <li>Beauty</li>
            </ul>
            
        </div>
        <div className="search">
            <ul>
                <input type="text" placeholder='Search...' /></ul>
            </div>
        <div className='right'>
            <ul><div className="signin">
                Signin / Signup
                </div></ul>
                
                <ul>
                <div className="cart">
                    Cart
                    </div></ul>
        </div>
    </div>
  )
}

export default Header