import { useNavigate } from "react-router";
import httpClient from "../../../api/httpClient"
import AbsoluteWindow from "../../../components/absoluteWindow/AbsoluteWindow"


function DisableAccount({ quitWindow }) {

  const navigate = useNavigate();

  const handleDisableAccount = async () => {
    try {
      const response = await httpClient.patch('/self/disable-self');
    if (response?.data.status === 'ok') {
      console.log("Account disabled. To enable it again contact maitre or admin");
      navigate('/auth/login')
    } else throw Error('Cannot disable account')
    } catch (error) {
      // console.log(error.message)
      if (error.response) {
        console.log(error.response.data.message);
      } else if (error.request) {
        console.log(error.request);
      } else {
        console.log(error);
      }
    }
  }

  return (
    <AbsoluteWindow quitWindow={quitWindow} >
      <div className="window-header">
        <h1>Disable Account</h1>
      </div>
      <h2>Are you sure you want to disable your account?</h2>
      <button className="btn" onClick={handleDisableAccount}>Disable Account</button>
    </AbsoluteWindow>
  )
}

export default DisableAccount