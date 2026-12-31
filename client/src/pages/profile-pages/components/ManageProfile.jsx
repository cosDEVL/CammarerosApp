import '../styles/profile-manage.css'
import React from 'react';
import { useNavigate, useOutletContext } from 'react-router';

function ManageProfile() {

    const navigate = useNavigate();
    const { userData, setUserData } = useOutletContext();

  return (
    <>
        {userData && (
            <>
                <div className='page-header'>
                    <h1 className='title'>Manage profile</h1>
                    <p className='desc'>Manage user data</p>
                </div>

                <div className='window'>
                    <h1 className='window-header'>Options</h1>
                    <button className='btn'>Edit profile</button>
                    <button className='btn'>Update email</button>
                    <button className='btn'>Update password</button>
                    <button className='btn danger'>Disable account</button>
                </div>

                <button className='btn back' onClick={() => navigate('/profile')}>Back</button>
            </>

        )}
    </>
  )
}

export default ManageProfile