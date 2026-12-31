import './styles/navbar.css'
import { useLocation } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import PageLink from './components/PageLink';
import {CalendarDays, NotepadText, User, Users, Wallet} from 'lucide-react';

function Navbar() {

  const { authState } = useAuth();
  const { pathname } = useLocation();

  

  return (
    <nav className='navbar'>
      <PageLink path='/services' pageIsActive={pathname.startsWith('/services')} >
        <NotepadText />
        <span>Services</span>
      </PageLink>
      <PageLink path='/calendar' pageIsActive={pathname.startsWith('/calendar')}>
        <CalendarDays />
        <span>Calendar</span>
      </PageLink>
      <PageLink path='/history' pageIsActive={pathname.startsWith('/history')}>
        <Wallet />
        <span>Historic</span>
      </PageLink>
      { 
        authState.userRole === 'maitre' 
          && 
        <PageLink path='/team' pageIsActive={pathname.startsWith('/team')}>
          <Users />
          <span>Team</span>
        </PageLink>
      }
      <PageLink path='/profile' pageIsActive={pathname.startsWith('/profile')}>
        <User />
        <span>Profile</span>
      </PageLink>
    </nav>
  )
}

export default Navbar