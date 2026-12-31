import React, { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import httpClient from '../../../api/httpClient';
import EditProfile from './EditProfile';
import UpdateEmail from './UpdateEmail';
import UpdatePassword from './UpdatePassword';
import DisableAccount from './DisableAccount';
import Avatar from '../../../components/avatar/Avatar';

const manageOptions = [ 'EDIT', 'UPDATE_EMAIL', 'UPDATE_PASSWORD', 'DISABLE_ACCOUNT' ]

function ViewProfile() {

    const navigate = useNavigate();
    const { userData, resetUserState } = useOutletContext();
    const [manageOption, setManageOption] = useState(null);

    const setEditOption = () => {
        setManageOption(manageOptions[0])
    }

    const setUpdateEmailOption = () => {
        setManageOption(manageOptions[1])
    }

    const setUpdatePasswordOption = () => {
        setManageOption(manageOptions[2])
    }

    const setDisableAccountOption = () => {
        setManageOption(manageOptions[3])
    }

    const resetManageOption = () => {
        setManageOption(null);
    }

    const logoutUser = async () => {
        try {
            const response = (await httpClient.post('/auth/logout')).data;
            if (response.status !== 'ok') throw Error('cannot execute the request');
            console.log(response);
            resetUserState();
            navigate('/auth/login');
        } catch (error) {
            console.log(error)
        }
    }

    const HIDDEN_FIELDS = new Set(['id', 'name', 'lastname', 'role']);

  return (
    <>
        {userData.name && (
            <>
                <div className='page-header'>
                    <h1 className='title'>User profile</h1>
                    <p className='desc'>View user data</p>
                </div>
                <div className='window'>
                    <div className='user-intro'>
                        <Avatar className='big' userName={userData.name} userLastname={userData.lastname} />
                        <p className='user-name'>{`${userData.name} ${userData.lastname}`}</p>
                        <p className='role'>{userData.role === 'user' ? 'Cameriere di sala' : 'Maitre'}</p>
                    </div>
                    <div className='user-service-bg'>
                        <div className='total'>
                            <p>14</p>
                            <p>Servizi svolti</p>
                        </div>
                        <div className='flex-border'>|</div>
                        <div className='to-be-paid'>
                            <p>2</p>
                            <p>Da saldare</p>
                        </div>
                    </div>
                     <button className='btn logout' onClick={() => logoutUser()}>Logout</button>
                </div>
                <div className='window'>
                    <div className='user-info'>
                        {
                            Object.entries(userData)
                                .filter(([key]) => !HIDDEN_FIELDS.has(key))
                                .map(([key, value], i) => (
                                    <div className='info' key={i}>
                                        <p className='label'>{key}</p>
                                        <p className='value'>{value}</p>
                                    </div>
                                ))
                        }
                    </div>
                </div>

                <div className="window">
                    <h1 className='window-header'>Manage profile</h1>
                    <button className='btn' onClick={setEditOption}>Edit profile</button>
                    <button className='btn' onClick={setUpdateEmailOption}>Update email</button>
                    <button className='btn' onClick={setUpdatePasswordOption}>Update password</button>
                    <button className='btn danger' onClick={setDisableAccountOption}>Disable account</button>
                </div>

            </>
        )}
        {/* Edit Profile Absolute Window */}
        {manageOption === manageOptions[0] && <EditProfile quitWindow={resetManageOption} />}
        {/* Update Email Absolute Window */}
        {manageOption === manageOptions[1] && <UpdateEmail quitWindow={resetManageOption} />}
        {/* Update Password Absolute Window */}
        {manageOption === manageOptions[2] && <UpdatePassword quitWindow={resetManageOption} />}
        {/* Disable Account Absolute Window */}
        {manageOption === manageOptions[3] && <DisableAccount quitWindow={resetManageOption} />}
    </>
  )
}

export default ViewProfile