import React from 'react'
import EmailInputField from '../inputField/EmailInputField';
import httpClient from '../../api/httpClient';

function UpdateEmailForm({form, handleQuitWindow}) {

  const { formData, updateFormData, updateUserData, resetFormData, checkCurrentEmail } = form;

  const submitForm = async (e) => {
    e.preventDefault();

    if (!checkCurrentEmail()) return;

    const { currentEmail, newEmail } = formData;
    try {
        const response = await httpClient.patch("/self/update-self-email", {
            currentEmail, 
            newEmail
            });
            if (response?.data.status === "ok") {
            updateUserData();
            handleQuitWindow();
            } else throw Error("Update failed");
        } catch (error) {
            // console.log(error.message)
            if (error.response) {
            console.log(error.response.data.message);
            } else if (error.request) {
            console.log(error.request);
            } else {
            console.log(error);
            }
            resetFormData();
            
        }
    
  }

  return (
    <>
      {
        formData && (
          <form onSubmit={submitForm}>
            <EmailInputField id='currentEmail' label='Current Email' value={formData.currentEmail} handleChange={updateFormData} />
            <EmailInputField id='newEmail' label='New Email' value={formData.newEmail} handleChange={updateFormData} />

            <button className="submit" type='submit'>Save new Email</button>
          </form>
        )
        
      }
    </>
  )
}

export default UpdateEmailForm