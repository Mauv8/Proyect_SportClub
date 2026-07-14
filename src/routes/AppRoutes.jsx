import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Home            from "../pages/Home"
import Login           from "../pages/Login"

import UserDashboard   from "../pages/user/UserDashboard"
import CoachDashboard  from "../pages/coach/CoachDashboard"
import AdminDashboard  from "../pages/admin/AdminDashboard"

import UserLayout      from "../layouts/UserLayout"
import CoachLayout     from "../layouts/CoachLayout"
import AdminLayout     from "../layouts/AdminLayout"

import PrivateRoute    from "./PrivateRoute"

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Públicas */}
        <Route path="/"      element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Rutas protegidas — Usuario */}
        <Route
          path="/user"
          element={
            <PrivateRoute requiredRole="user">
              <UserLayout />
            </PrivateRoute>
          }
        >
          <Route index            element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
        </Route>

        {/* Rutas protegidas — Coach */}
        <Route
          path="/coach"
          element={
            <PrivateRoute requiredRole="coach">
              <CoachLayout />
            </PrivateRoute>
          }
        >
          <Route index            element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<CoachDashboard />} />
        </Route>

        {/* Rutas protegidas — Admin */}
        <Route
          path="/admin"
          element={
            <PrivateRoute requiredRole="admin">
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index            element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes