import { useState } from 'react'
import '../styles/auth-form.css';

import SignUpForm from '../../../components/form/SignUpForm';


const initialFormState = {
  name: "",
  lastname: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  inviteCode: ""
}



function Register() {

  const [formData, setFormData] = useState(initialFormState);

  const updateFormData = ({name, value}) => {

        setFormData(prevData => {
        return {
            ...prevData,
            [name]: value
        }
        })
    }

  const resetPassword = () => {
    setFormData(prevForm => {
        return {
            ...prevForm,
            password: '',
            confirmPassword: ''
        }
    })
  }
  
  return (
    <div className='window'>
        <SignUpForm form={{formData, updateFormData, resetPassword}} />
    </div>
  )
}

export default Register