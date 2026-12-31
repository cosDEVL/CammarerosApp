import { NavLink, useNavigate } from "react-router"

function PageLink({ path, pageIsActive = false, children }) {

  const navigate = useNavigate();

  return (
    <NavLink to={path}>
      {children}
    </NavLink>
  )
}

export default PageLink