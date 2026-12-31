import TextInputField from "../inputField/TextInputField";
import { KeyRound, User } from "lucide-react";
import PhoneInputField from "../inputField/PhoneInputField";
import EmailInputField from "../inputField/EmailInputField";
import PasswordInputField from "../inputField/PasswordInputField";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";
import httpClient from "../../api/httpClient";

function SignUpForm({ form }) {
  const navigate = useNavigate();
  const { authState, authDispatch } = useAuth();
  const { formData, updateFormData, resetPassword } = form;

  const checkConfirmPassword = () => {
    if (!(formData.confirmPassword === formData.password)) {
      console.log("Confirm password inserted is wrong");
      resetPassword();
      return false;
    }

    return true;
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!checkConfirmPassword()) return;

    const { name, lastname, phone, email, password, inviteCode } = formData;

    try {
      const response = await httpClient.post("/auth/register", {
        name,
        lastname,
        phone,
        email,
        password,
        inviteCode,
      });
      console.log(response);
      if (response?.data.status === "ok") {
        authDispatch({
          type: "LOGIN",
          payload: { user: response.data.user },
        });
        navigate("/profile");
      } else throw Error("Registration failed");
    } catch (error) {
      // console.log(error.message)
      if (error.response) {
        console.log(error.response.data.message);
      } else if (error.request) {
        console.log(error.request);
      } else {
        console.log(error);
      }

      resetPassword();
    }
  };

  return (
    <>
      {formData && (
        <form onSubmit={submitForm}>
          <div className="name-lastname-field">
            <TextInputField
              id="name"
              label="Name"
              placeholder="Mario"
              value={formData.name}
              handleChange={updateFormData}
              required
            >
              <User />
            </TextInputField>
            <TextInputField
              id="lastname"
              label="Lastname"
              placeholder="Rossi"
              value={formData.lastname}
              handleChange={updateFormData}
              required
            />
          </div>

          <PhoneInputField
            value={formData.phone}
            handleChange={updateFormData}
            required
          />

          <EmailInputField
            value={formData.email}
            handleChange={updateFormData}
            required
          />

          <PasswordInputField
            id='password'
            label='Password'
            value={formData.password}
            handleChange={updateFormData}
            required
          />
          <PasswordInputField
            id='confirmPassword'
            label='Confirm Password'
            value={formData.confirmPassword}
            handleChange={updateFormData}
            required
          />

          <div className="invite-code">
            <TextInputField
              id="inviteCode"
              label="Invite Code"
              value={formData.inviteCode}
              handleChange={updateFormData}
              required
            >
              <KeyRound />
            </TextInputField>
          </div>

          <button className="submit" type="submit">
            Signup
          </button>
        </form>
      )}
    </>
  );
}

export default SignUpForm;
