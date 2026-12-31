import React from "react";
import TextInputField from "../inputField/TextInputField";
import { User } from "lucide-react";
import PhoneInputField from "../inputField/PhoneInputField";
import httpClient from "../../api/httpClient";

function UpdateProfileForm({ form, handleQuitWindow }) {
  const { formData, updateFormData, updateUserData, resetFormData } = form;

    const submitForm = async (e) => {
    e.preventDefault();

    const { name, lastname, phone } = formData

    try {
        const response = await httpClient.patch("/self/update-self", {
            name,
            lastname,
            phone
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
            resetFormData()
            
        }
    }

  return (
    <>
      {formData && (
        <form onSubmit={submitForm}>
          <div className="name-lastname-field">
            <TextInputField
              id="name"
              label="Name"
              value={formData.name}
              handleChange={updateFormData}
              required
            >
              <User />
            </TextInputField>
            <TextInputField
              id="lastname"
              label="Lastname"
              value={formData.lastname}
              handleChange={updateFormData}
              required
            />
          </div>
          <PhoneInputField
            value={formData.phone}
            handleChange={updateFormData}
          />

          <button className="submit" type="submit">
            Save Profile
          </button>
        </form>
      )}
    </>
  );
}

export default UpdateProfileForm;
