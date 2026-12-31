import InputFieldLabel from './components/InputFieldLabel'
import { Phone } from 'lucide-react'

function PhoneInputField({value, handleChange}) {
  return (
    <InputFieldLabel id="phone" label="Phone Number" >
         <div className='input'>
            <Phone />
            <input  type="text"
                    id="phone"
                    name="phone"
                    value={value}
                    pattern="[0-9]{10}"
                    onChange={(e) => handleChange(e.target)}
                    required />
        </div>
    </InputFieldLabel>
  )
}

export default PhoneInputField;