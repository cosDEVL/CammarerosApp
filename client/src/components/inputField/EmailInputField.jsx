import InputFieldLabel from './components/InputFieldLabel'
import { Mail } from 'lucide-react'

function EmailInputField({ id="email", label="Email", value, handleChange}) {
  return (
    <InputFieldLabel id={id} label={label} >
         <div className='input'>
            <Mail />
            <input  type="email"
                    id={id}
                    name={id}
                    placeholder='mario.rossi@gmail.com'
                    value={value}
                    onChange={(e) => handleChange(e.target)}
                    required />
        </div>
        
    </InputFieldLabel>
  )
}

export default EmailInputField;