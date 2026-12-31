
import InputFieldLabel from './components/InputFieldLabel'

function TextInputField({ id, label, placeholder = "", value, handleChange, required = false, children }) {
  return (
    <InputFieldLabel id={id} label={label} >
         <div className='input'>
            {children}
            <input  type="text"
                    id={id}
                    name={id}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => handleChange(e.target)} 
                    required={required} />
        </div>
    </InputFieldLabel>
  )
}

export default TextInputField;