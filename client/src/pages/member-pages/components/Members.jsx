import { RefreshCcw } from "lucide-react"
import { useOutletContext } from "react-router"
import Avatar from "../../../components/avatar/Avatar";

function Members() {

  const { membersList } = useOutletContext();

  return (
    <>
    
      <div className="window invite-code">
        <h1>Active Invite Code</h1>
        <p>Necessary for new registrations</p>

        <div className="token">
          {/* Token state to be done */}
          <h1>BANQUET-FI-2026</h1> 
          <button type="button">Copy</button>
          <button type="button"><RefreshCcw /></button>
        </div>
      </div>

      {
        membersList.map(member => {
          return (
            <div className="window">
              <div className="info1">
                <Avatar className='small' userName={member.name} userLastname={member.lastname} />
                <div className="member-info">
                  
                </div>
              </div>
              <div className="info2"></div>
            </div>
          )
        })
      }

    </>
  )
}

export default Members