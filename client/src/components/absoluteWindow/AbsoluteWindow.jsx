import './styles/profile-manage-window.css';

function AbsoluteWindow({quitWindow, children }) {
  return (
    <div className="absolute-window">
      <div className="window">
        {children}
      </div>
      <button className='btn close-absolute-window' onClick={quitWindow}>Back</button>
    </div>
  )
}

export default AbsoluteWindow