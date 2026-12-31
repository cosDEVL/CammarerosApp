import './styles/avatar.css';

function Avatar({ userName, userLastname, className }) {
  return (
    <div className={`avatar ${className}`}>
      <span>{userName[0]}</span>
      <span>{userLastname[0]}</span>
    </div>
  )
}

export default Avatar