import { useOutletContext } from 'react-router';
import AbsoluteWindow from '../../../components/absoluteWindow/AbsoluteWindow';
import UpdateEmailForm from '../../../components/form/UpdateEmailForm';
import { useState } from 'react';

const initialFormState = {
    currentEmail: '',
    newEmail: ''
  }

function UpdateEmail({ quitWindow }) {

  const {userData, setUserData} = useOutletContext();
  const [formData, setFormData] = useState(initialFormState);

  const updateFormData = ({name, value}) => {
    setFormData(prevForm => {
      return {
        ...prevForm,
        [name]: value
      }
    })
  }

  const updateUserData = () => {
    setUserData(prevData => {
      return {
        ...prevData,
        email: formData.newEmail
      }
    })
  }

  const resetFormData = () => {
    setFormData(initialFormState);
  }

  const checkCurrentEmail = () => {
    if (formData.currentEmail !== userData.email) {
      console.log("Current email inserted is incorrect")
      resetFormData();
      return false;
    }

    return true;
  }

  return (
    <AbsoluteWindow quitWindow={quitWindow}>
      <div className="window-header">
        <h1>Update Email</h1>
      </div>
      <UpdateEmailForm form={{ formData, updateFormData, updateUserData, resetFormData, checkCurrentEmail }} handleQuitWindow={quitWindow} />
    </AbsoluteWindow>
  )
}

export default UpdateEmail