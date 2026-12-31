import { useNavigate } from "react-router"
import { useAuth } from "../../hooks/useAuth";
import EmailInputField from "../inputField/EmailInputField";
import PasswordInputField from "../inputField/PasswordInputField";
import httpClient from "../../api/httpClient";

function LogInForm({ form }) {

    const navigate = useNavigate();
    const { authState, authDispatch } = useAuth();
    const { formData, updateFormData, resetPassword } = form;

    const submitForm = async (e) => {
        e.preventDefault();
        const {email, password} = formData;

        try {
        const response = (await httpClient.post('auth/login', { email, password }));
        console.log(response.data)
        if (response?.data.status === 'ok') {
            authDispatch({
            type: "LOGIN",
            payload: { user: response.data.data.user }
            })

            navigate('/profile');

        } else throw Error("Login failed");
        } catch (error) {
        if (error.response) {
            console.log(error.response)
        } else if (error.request) {
            console.log(error.request)
        } else {
            console.log(error)
        }

        resetPassword();
        }
    }

  return (
    <form onSubmit={submitForm}>
        
        <EmailInputField value={formData.email} handleChange={updateFormData} required />
        <PasswordInputField id="password" label="Password" value={formData.password} handleChange={updateFormData} required />

        <button className='submit' type='submit'>Login</button>
    </form>
  )
}

export default LogInForm