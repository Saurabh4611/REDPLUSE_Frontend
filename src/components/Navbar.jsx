import React from 'react'
import { signup } from '../Redpluse'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

    let navigate = useNavigate();
  const handleClick = () => {
    navigate('/Home');
  };

  return (
    <div>
    
   
    
    
    
    <div className='navbar'>

      <div className='nav-logo'>
    <img src="/images/non-pg.png" alt="Redpluse Logo" className='nav-logo' onClick={handleClick}></img>
    </div>
        <nav className='nav-links'>
            <Link to="/Home" className='nav-btn'>Home</Link> |
            <Link to="/login" className='nav-btn'>Login</Link> |
           <Link to="/signup" className='nav-btn'>Signup</Link>
           
           
        </nav>
      </div>
    </div>
  )
}

export default Navbar
