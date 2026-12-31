import { UtensilsCrossed } from 'lucide-react';
import { NavLink, Outlet } from "react-router";
import './styles/auth-main.css';
import { useState } from 'react';

function Auth() {


  return (
    <>

      <div className="app-logo">
        <div className='logo'>
          <UtensilsCrossed />
        </div>
        <h1>CammarerosBrothers</h1>
      </div>
        
      <div className="navigation">
          <NavLink className='nav-link' to='login' onClick={() => setIsLoggingIn(true)}>Login</NavLink>
          <NavLink className='nav-link' to='register' onClick={() => setIsLoggingIn(false)}>Register</NavLink>
      </div>
      <Outlet />
    </>
  )
}

export default Auth