import './App.css'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import DashboardHome from './pages/dashboard/home'
import Login from './pages/login/login'
import Register from './pages/login/register'
import Home from './pages/home/home'
import ProtectedRoute from './components/route/protected-route'
import ProtectedRouteFromUser from './components/route/protected-route-from-user'
import AddEvent from './pages/dashboard/add-event'
import DashboardEvent from './pages/dashboard/event'
import DashboardUsers from './pages/dashboard/users'
import EventRegister from './pages/event-register/event-register'
import EventDetails from './pages/dashboard/event-details'

function App() {

  return (
    <>
      <BrowserRouter>

        <Routes>

          <Route path="/" element={<ProtectedRoute navigateUrl="/login"><Home /></ProtectedRoute>}></Route>
          <Route path="/event/:id" element={<ProtectedRoute navigateUrl="/login"><EventRegister /></ProtectedRoute>}></Route>
          <Route path="/login" element={<ProtectedRouteFromUser navigateUrl='/'><Login /></ProtectedRouteFromUser>}></Route>
          <Route path="/register" element={<ProtectedRouteFromUser navigateUrl='/'><Register /></ProtectedRouteFromUser>}></Route>

          <Route path="/dashboard" element={<ProtectedRoute navigateUrl="/login"><DashboardHome /></ProtectedRoute>}></Route>
          <Route path="/dashboard/event-add" element={<ProtectedRoute navigateUrl="/login"><AddEvent /></ProtectedRoute>}></Route>
          <Route path="/dashboard/event" element={<ProtectedRoute navigateUrl="/login"><DashboardEvent /></ProtectedRoute>}></Route>
          <Route path="/dashboard/event/:id" element={<ProtectedRoute navigateUrl="/login"><EventDetails /></ProtectedRoute>}></Route>
          <Route path="/dashboard/users" element={<ProtectedRoute navigateUrl="/login"><DashboardUsers /></ProtectedRoute>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
