import { useOutletContext } from 'react-router';
import AbsoluteWindow from '../../../components/absoluteWindow/AbsoluteWindow';
import UpdateProfileForm from '../../../components/form/UpdateProfileForm';
import { useState } from 'react';
import httpClient from '../../../api/httpClient';
import { useAuth } from '../../../hooks/useAuth';


function EditProfile({ quitWindow }) {

  
  const {userData, setUserData} = useOutletContext();
  
  const backupData = {
    name: userData.name,
    lastname: userData.lastname,
    phone: userData.phone
  };

  const [formData, setFormData] = useState(backupData);

  const updateFormData = ({name, value}) => {
    setFormData(prevData => {
      return {
        ...prevData,
        [name]: value
      }
    })
  }

  const updateUserData = () => {
    setUserData(prevData => {
        return {
        ...prevData,
        ...formData
        }
    })
  }

  const resetFormData = () => {
    setFormData(backupData);
  }

  

  return (

    <AbsoluteWindow quitWindow={quitWindow}>
      <div className="window-header">
        <h1>Edit profile info</h1>
      </div>
      <UpdateProfileForm form={{ formData, updateFormData, updateUserData, resetFormData }} handleQuitWindow={quitWindow} />

    </AbsoluteWindow>

  );
}

export default EditProfile;
