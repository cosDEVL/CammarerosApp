import '../styles/auth-form.css';
import { useState } from 'react'

import LogInForm from '../../../components/form/LogInForm';

const initialFormState = {
  email: "",
  password: ""
}

function Login() {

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
        password: ''
      }
    })
  }



  return (
    <div className='window'>
        <LogInForm form={{formData, updateFormData, resetPassword}} />
    </div>
  )
}

export default Login