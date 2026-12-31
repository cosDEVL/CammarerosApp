import { useState } from 'react';
import InputFieldLabel from './components/InputFieldLabel'
import { Eye, EyeOff } from 'lucide-react';

function PasswordInputField({ id, label, value, handleChange}) {

  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(prev => !prev);
  }

  return (
    <InputFieldLabel id={id} label={label} >
         <div className='input'>
            <input  type={!showPassword ? "password" : "text"}
                    id={id}
                    name={id}
                    value={value}
                    onChange={(e) => handleChange(e.target)}
                    required />
            { !showPassword ? <Eye onClick={toggleShowPassword} /> : <EyeOff onClick={toggleShowPassword} />  }
        </div>
    </InputFieldLabel>
  )
}

export default PasswordInputField;