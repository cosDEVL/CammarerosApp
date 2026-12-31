import React, { useEffect, useState } from 'react'
import httpClient from '../../api/httpClient';
import './styles/profile-main.css';
import { Outlet, useNavigate } from 'react-router';

const initialUserDataState = {
    id: null,
    name: null,
    lastname: null,
    phone: null,
    email: null,
    role: null
}

function Profile() {

    const [userData, setUserData] = useState(initialUserDataState);
    
    const loadUserData = (data) => {
            setUserData(() => {
                return {
                    ...data
                }
            })
        }
        
    const resetUserState = () => {
        setUserData(initialUserDataState);
    }

    useEffect(() => {
    
        async function getUserData() {
            try {
                const response = (await httpClient.get('/self/data')).data;
                if (response.status !== 'ok') throw Error("cannot retrieve user data");
                loadUserData(response.data.user);    
            } catch (error) {
                console.log(error)
            }
         }
         getUserData();
    
    }, [])

  return (
    <>
        <Outlet context={{userData, setUserData, resetUserState}} />
    </>
  )
}

export default Profile