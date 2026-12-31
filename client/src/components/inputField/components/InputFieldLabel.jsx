import '../styles/input-field.css';

function InputFieldLabel({ id, label, children }) {
  return (
    <div className='input-field'>
        <label htmlFor={id}>{label}</label>
        { children }
    </div>
  )
}

export default InputFieldLabel