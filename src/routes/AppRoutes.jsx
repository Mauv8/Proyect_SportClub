import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Home            from "../pages/Home"
import Login           from "../pages/Login"
import Register        from "../pages/Register"
import Profile         from "../pages/Profile"

import UserDashboard      from "../pages/user/UserDashboard"
import ClasesDisponibles  from "../pages/user/ClasesDisponibles"
import MisReservas        from "../pages/user/MisReservas"

import CoachDashboard  from "../pages/coach/CoachDashboard"
import MisClases       from "../pages/coach/MisClases"
import MiHorario       from "../pages/coach/MiHorario"

import AdminDashboard  from "../pages/admin/AdminDashboard"
import Usuarios        from "../pages/admin/Usuarios"
import Deportes        from "../pages/admin/Deportes"
import Salas           from "../pages/admin/Salas"
import Asignaciones    from "../pages/admin/Asignaciones"
import Horarios        from "../pages/admin/Horarios"
import Reservas        from "../pages/admin/Reservas"

import UserLayout      from "../layouts/UserLayout"
import CoachLayout     from "../layouts/CoachLayout"
import AdminLayout     from "../layouts/AdminLayout"

import PrivateRoute    from "./PrivateRoute"

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Públicas */}
        <Route path="/"         element={<Home />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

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
          <Route path="clases"    element={<ClasesDisponibles />} />
          <Route path="reservas"  element={<MisReservas />} />
          <Route path="perfil"    element={<Profile />} />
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
          <Route index              element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"   element={<CoachDashboard />} />
          <Route path="mis-clases"  element={<MisClases />} />
          <Route path="mi-horario"  element={<MiHorario />} />
          <Route path="perfil"      element={<Profile />} />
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
          <Route index               element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"    element={<AdminDashboard />} />
          <Route path="usuarios"     element={<Usuarios />} />
          <Route path="deportes"     element={<Deportes />} />
          <Route path="salas"        element={<Salas />} />
          <Route path="asignaciones" element={<Asignaciones />} />
          <Route path="horarios"     element={<Horarios />} />
          <Route path="reservas"     element={<Reservas />} />
          <Route path="perfil"       element={<Profile />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
