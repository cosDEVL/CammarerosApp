import { NavLink, Outlet, redirect, useLocation, useNavigate } from 'react-router'
import './App.css'
import { Profiler, useEffect } from 'react'
import AuthProvider from './context/AuthContext'
import httpClient from './api/httpClient'
import { useAuth } from './hooks/useAuth'
import Navbar from './components/navbar/Navbar'
import { useAuthBootstrap } from './hooks/useAuthBootstrap'



function App() {

  const { pathname } = useLocation();
  const { authState, authDispatch } = useAuth();
  useAuthBootstrap(authDispatch);

  const isAuthPage = pathname.startsWith('/auth');

  return (
    <div className="container">
      <div className='page'>
        <Outlet />
      </div>
      { !isAuthPage && <Navbar /> }
    </div>
  )
}

export default App
