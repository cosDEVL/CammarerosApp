import AbsoluteWindow from '../../../components/absoluteWindow/AbsoluteWindow';
import { useState } from 'react';
import UpdatePasswordForm from '../../../components/form/UpdatePasswordForm';

const initialFormState = {
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: ''
};

function UpdatePassword({ quitWindow }) {

  const [ formData, setFormData ] = useState(initialFormState);

  const updateFormData = ({ name, value }) => {
    setFormData(prevForm => {
      return {
        ...prevForm,
        [name]: value
      }
    })
  }

  const resetFormData = () => {
    setFormData(initialFormState);
  }

  const checkConfirmPassword = () => {
    if (formData.newPassword !== formData.confirmNewPassword) {
      console.log("New Passwords are not equal");
      return false;
    }
    return true;
  }


  return (
    <AbsoluteWindow quitWindow={quitWindow}>
      <div className="window-header">
        <h1>Update Password</h1>
      </div>
      <UpdatePasswordForm form={{ formData, updateFormData, resetFormData, checkConfirmPassword }} handleQuitWindow={quitWindow} />
    </AbsoluteWindow>
  )
}

export default UpdatePassword