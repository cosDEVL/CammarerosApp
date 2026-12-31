import React from 'react'
import PasswordInputField from '../inputField/PasswordInputField';
import httpClient from '../../api/httpClient';

function UpdatePasswordForm({ form, handleQuitWindow }) {

  const { formData, updateFormData, resetFormData, checkConfirmPassword } = form;

  const submitForm = async (e) => {
    e.preventDefault();

    // if (!checkConfirmPassword()) {
    //   resetFormData();
    //   return;
    // }

    const { currentPassword, newPassword, confirmNewPassword } = formData;

    try {
      const response = await httpClient.patch('/self/update-self-password', { currentPassword, newPassword, confirmNewPassword });
      if (response.data.status === 'ok') {
        handleQuitWindow()
      } else throw Error('Update failed')
    } catch (error) {
      if (error.response) {
        console.log(error.response.data.message);
      } else if (error.request) {
        console.log(error.request);
      } else {
        console.log(error);
      }
      // resetFormData();
    }


    
  }

  return (
    <>
      {
        formData && (
          <form onSubmit={submitForm}>
            <PasswordInputField id="currentPassword" label="Current Password" value={formData.currentPassword} handleChange={updateFormData} />
            <PasswordInputField id="newPassword" label="New Password" value={formData.newPassword} handleChange={updateFormData} />
            <PasswordInputField id="confirmNewPassword" label="Confirm New Password" value={formData.confirmNewPassword} handleChange={updateFormData} />
            <button type="submit" className='submit'>Save new Password</button>
          </form>
        )
      }
    </>
  )
}

export default UpdatePasswordForm;