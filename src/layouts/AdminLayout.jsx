import { Outlet, useLocation } from "react-router-dom"
import Sidebar from "../components/Sidebar"

function AdminLayout() {
  const { pathname } = useLocation()
  return (
    <div className="theme-admin db-wrapper">
      <Sidebar currentPath={pathname} />
      <main className="db-main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
