import { createBrowserRouter, Navigate } from 'react-router';
import App from '../App';
import Auth from '../pages/auth-pages/Auth';
import Login from '../pages/auth-pages/components/Login';
import Register from '../pages/auth-pages/components/Register';
import Profile from '../pages/profile-pages/Profile';
import ViewProfile from '../pages/profile-pages/components/ViewProfile';
import AvailabilitiesCalendar from '../pages/calendar-pages/AvailabilitiesCalendar';
import Historic from '../pages/historical-pages/Historic';
import Services from '../pages/services-pages/Services';

import GuestRoute from './GuestRoute';
import ProtectedRoute from './ProtectedRoute';
import Team from '../pages/member-pages/Team';
import Members from '../pages/member-pages/components/Members';
import Locations from '../pages/member-pages/components/Locations';



export default createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            {
                index: true, element: <Navigate to='/profile' replace />
            },
            {
                path: 'auth',
                element: <GuestRoute />,
                children: [
                    {
                        Component: Auth,
                        children: [
                            { index: true, element: <Navigate to='login' replace />},
                            { path: 'login', Component: Login },
                            { path: 'register', Component: Register },
                        ]
                    }
                ]
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: 'profile',
                        Component: Profile,
                        children: [
                            { index: true, Component: ViewProfile },
                        ]
                    },
                    {
                        path: 'calendar',
                        Component: AvailabilitiesCalendar,
                    },
                    {
                        path: 'history',
                        Component: Historic,
                    },
                    {
                        path: 'services',
                        Component: Services,
                    },
                    {
                        path: 'team',
                        Component: Team,
                        children: [
                            { index: true, element: <Navigate to='members' replace /> },
                            { path: 'members', Component: Members },
                            { path: 'locations', Component: Locations }
                        ]
                    },
                ]
            },
            {
                path: '*',
                element: <Navigate to='/profile' replace />
            }
        ]
    }
])
